"""Render a 60 fps full-length print using the exact, already padded AAC track.
For inputs of arbitrary duration and excerpt renders, use render.py instead.
"""
from __future__ import annotations
from concurrent.futures import ProcessPoolExecutor, as_completed
from contextlib import redirect_stdout
from fractions import Fraction
from pathlib import Path
import argparse
import hashlib
import os
import shutil
import subprocess
import tempfile
import time

import av

from render import Stage, TOTAL, FPS, ROOT, encode


def soundtrack(file):
    with av.open(str(file)) as container:
        stream = container.streams.audio[0]
        if (stream.codec.name != 'aac' or stream.codec_context.sample_rate != 48000
                or stream.start_time != 0 or stream.duration * stream.time_base != Fraction(TOTAL, FPS)):
            raise ValueError('Expected a frame-zero 48 kHz AAC track including the 408-frame end credits. '
                             'Use render.py to pad a song without credits.')
        h = hashlib.sha256()
        for packet in container.demux(stream):
            if packet.size:
                h.update(str((packet.pts, packet.dts, packet.duration, packet.size)).encode('ascii'))
                h.update(bytes(packet))
        return h.digest()


def signature():
    root = ROOT/'src'
    h = hashlib.sha256()
    for file in sorted(root.rglob('*')):
        if file.is_file():
            h.update(file.relative_to(root).as_posix().encode())
            h.update(file.read_bytes())
    return h.digest()


def verify(file, width, count):
    with av.open(str(file)) as container:
        stream = container.streams.video[0]
        if not (stream.frames == count and stream.width == width and stream.height * 16 == width * 9
                and stream.duration * stream.time_base == Fraction(count, FPS)
                and stream.average_rate == FPS and stream.start_time == 0):
            raise ValueError(f'Invalid picture dimensions or timeline in {file}')
        pts = sorted(p.pts for p in container.demux(stream) if p.size)
        if len(pts) != count or any(t * stream.time_base * FPS != i for i, t in enumerate(pts)):
            raise ValueError(f'Incorrect frame times in {file}')


def piece(job):
    file, w, lyrics, a, b, preset, crf = job
    with file.with_suffix('.log').open('w', encoding='utf-8') as log, redirect_stdout(log):
        with Stage(w, lyrics) as stage:
            encode(stage, file, a, b, None, crf, preset)
    verify(file, w, b-a)
    return b-a


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--out', required=True, type=Path)
    p.add_argument('--audio', required=True, type=Path)
    p.add_argument('--lyrics', required=True, type=Path)
    p.add_argument('--width', type=int, default=3840)
    p.add_argument('--jobs', type=int, default=3, choices=range(1, 9))
    p.add_argument('--crf', type=int, default=12, choices=range(1, 36))
    p.add_argument('--preset', choices=['fast', 'medium', 'slow'], default='medium')
    opt = p.parse_args()
    ff = os.environ.get('MV_FFMPEG') or shutil.which('ffmpeg')
    if not ff:
        p.error('FFmpeg not found. Set MV_FFMPEG to the executable path.')
    if opt.out.exists() or opt.out.suffix.lower() != '.mp4':
        p.error('Choose a new output file ending in .mp4.')
    if not 320 <= opt.width <= 3840 or opt.width % 16:
        p.error('Width must be a multiple of 16 from 320 to 3840.')
    song = soundtrack(opt.audio)
    words = opt.lyrics.read_text(encoding='utf-8-sig')
    if not words.strip():
        p.error('Empty lyric file.')
    src = signature()
    opt.out.parent.mkdir(parents=True, exist_ok=True)
    start = time.monotonic()
    with tempfile.TemporaryDirectory(prefix='render-', dir=opt.out.parent) as wd:
        wd = Path(wd)
        jobs = [(wd/f'{i:05d}.mp4', opt.width, words, i, min(i+600, TOTAL), opt.preset, opt.crf)
                for i in range(0, TOTAL, 600)]
        with ProcessPoolExecutor(max_workers=opt.jobs) as pool:
            tasks = [pool.submit(piece, job) for job in jobs]
            count = 0
            for task in as_completed(tasks):
                count += task.result()
                print(f'{count}/{TOTAL} at {count/(time.monotonic()-start):.1f} fps', flush=True)
        if signature() != src:
            raise RuntimeError('The source changed during the render.')
        queue = wd/'cuts.txt'
        queue.write_text(''.join(f"file '{file.name}'\nduration {(b-a)/FPS:.9f}\n"
                                 for file, _, _, a, b, _, _ in jobs), encoding='ascii')
        done = wd/'print.mp4'
        subprocess.run([ff, '-v', 'error', '-n', '-nostdin', '-f', 'concat', '-safe', '1',
                        '-i', str(queue), '-i', str(opt.audio), '-map', '0:v:0', '-map', '1:a:0',
                        '-c', 'copy', '-map_metadata', '-1', '-map_chapters', '-1', '-movie_timescale', '60000',
                        '-video_track_timescale', '60000', '-metadata', 'title=I Begin at Three · R14.2',
                        '-metadata', 'artist=Kumuze · Codex', '-metadata', 'comment=Music by Mili · world.execute(me);',
                        '-movflags', '+faststart', str(done)], check=True)
        verify(done, opt.width, TOTAL)
        if soundtrack(done) != song:
            raise RuntimeError('AAC packet content or timing changed')
        with opt.out.open('xb') as output, done.open('rb') as input_file:
            shutil.copyfileobj(input_file, output, 1024 * 1024)
        print(f'{opt.out} · {TOTAL} frames · original AAC stream verified')


if __name__ == '__main__':
    main()
