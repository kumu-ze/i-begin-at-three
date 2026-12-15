"""Recompute the musical event table from a local, frame-zero soundtrack.
Requires numpy and FFmpeg. With no --out, compare against the bundled table.
"""
from __future__ import annotations
import argparse
import json
import os
from pathlib import Path
import shutil
import subprocess
import numpy as np


def flux(signal, low, high, sr=24000):
    """Positive log spectral differences, measured 300 times per second."""
    n = 2304 if low < 400 else 864
    frames = np.lib.stride_tricks.sliding_window_view(np.pad(signal, (n//2, n//2)), n)[::80]
    bins = slice(max(1, round(low*n/sr)), round(high*n/sr))
    win = np.hanning(n).astype('float32')
    mag = np.concatenate([np.abs(np.fft.rfft(win*frames[j:j+512], axis=1)[:, bins])
                          for j in range(0, len(frames), 512)])
    logmag = np.log1p(mag*.8)
    rise = np.maximum(0, logmag[6:]-logmag[:-6]).mean(axis=1)
    rise = np.pad(rise, (3, 3))
    return rise / max(1e-8, np.percentile(rise, 95))


def measure(file):
    ff = os.environ.get('MV_FFMPEG') or shutil.which('ffmpeg')
    if not ff:
        raise RuntimeError('Specify the FFmpeg executable with MV_FFMPEG')
    raw = subprocess.check_output([ff, '-loglevel', 'error', '-nostdin', '-i', str(file),
                                   '-vn', '-ac', '2', '-ar', '24000', '-f', 'f32le', '-'])
    pcm = np.frombuffer(raw, dtype='<f4').reshape(-1, 2)
    if len(pcm) < 212*24000:
        raise ValueError('The intensity reference requires the complete song')
    bands = [(37, 125), (140, 320), (480, 2300), (2200, 5500), (5800, 11500)]
    mid = np.array([flux(pcm.mean(axis=1), *b) for b in bands])
    side = np.array([flux((pcm[:, 0]-pcm[:, 1])*.5, *b) for b in bands])
    bass = mid[0]*.8 + mid[1]*.2
    attack = mid[1]*.23 + mid[3]*.36 + side[3]*.16 + mid[4]*.25
    top = mid[4]*.72 + side[4]*.28
    wide = side.mean(axis=0)
    score = bass*.27 + attack*.28 + top*.23 + wide*.22
    # At 60 fps, five analysis samples fit into one video frame.
    ticks = np.arange(len(score))/5
    rows = []
    for index in range(918):
        center = 60*.2608 + index*3600/130/2
        sample = slice(round(5*(center-5.4)), round(5*(center+4.4)))
        frame = round(float(ticks[sample][np.argmax(score[sample])]))
        levels = [round(float(np.clip(np.max(x[sample])*.72-.12, 0., 1.33)), 2)
                  for x in (bass, attack, top, wide)]
        rows.append([index, frame, *levels])
    return rows


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('song', type=Path)
    parser.add_argument('--out', type=Path)
    opt = parser.parse_args()
    rows = measure(opt.song)
    if opt.out:
        with opt.out.open('x', encoding='utf8', newline='\n') as out:
            out.write('// Measured local transients. Columns are eighth, frame, bass, attack, treble, sides.\n')
            out.write('export const events = [\n')
            out.write(',\n'.join('  '+json.dumps(q, separators=(',', ':')) for q in rows)+'\n]\n')
    else:
        table = Path(__file__).resolve().parents[1]/'src/rhythm/events.mjs'
        expected = json.loads(table.read_text(encoding='utf8').split('= ', 1)[1])
        delta = [a[0] for a, b in zip(rows, expected, strict=True) if a != b]
        if delta:
            raise SystemExit(f'{len(delta)} event rows differ. First mismatches at {delta[:8]}')
        print(f'{len(rows)} events matched including frame numbers and four levels.')


if __name__ == '__main__':
    main()
