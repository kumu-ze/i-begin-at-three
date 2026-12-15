"""Render the final 60 fps timeline offline, including the 408-frame coda."""
from __future__ import annotations

import argparse
import base64
import os
import shutil
import subprocess
import time
from contextlib import ExitStack
from pathlib import Path
from urllib.parse import unquote, urlsplit

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
HOST = "https://film.invalid/"
MIME = {".mjs": "text/javascript", ".json": "application/json",
        ".ttf": "font/ttf", ".txt": "text/plain"}
FPS, SONG, OUTRO = 60, 12740, 408
TOTAL = SONG + OUTRO


class Stage:
    """Serve only the local stage to one headless Chromium tab. No open port."""

    def __init__(self, width=1600, lyrics="", browser=None):
        self.w = width
        self.lyrics = lyrics
        self.exe = browser or os.environ.get("MV_BROWSER")
        self.errors = []
        self.stack = ExitStack()

    def serve(self, route):
        url = urlsplit(route.request.url)
        if url.netloc != "film.invalid" or url.scheme != "https" or route.request.method != "GET":
            self.errors.append(url.path)
            return route.abort()
        if url.path == "/":
            return route.fulfill(content_type="text/html", body='<meta charset="utf-8"><canvas></canvas>')
        file = (ROOT / unquote(url.path[1:])).resolve()
        if not file.is_relative_to(ROOT / "src") or file.suffix not in MIME or not file.is_file():
            self.errors.append(url.path)
            return route.abort()
        route.fulfill(body=file.read_bytes(), content_type=MIME[file.suffix])

    def __enter__(self):
        if self.w % 16 or not 320 <= self.w <= 3840:
            raise ValueError("width must be a multiple of 16 from 320 to 3840")
        try:
            pw = self.stack.enter_context(sync_playwright())
            browser = pw.chromium.launch(headless=True, executable_path=self.exe, args=[
                "--disable-background-networking", "--disable-gpu", "--force-color-profile=srgb"])
            self.stack.callback(browser.close)
            self.page = browser.new_page(service_workers="block")
            self.page.on("pageerror", lambda error: self.errors.append(str(error)))
            self.page.route("**/*", self.serve)
            self.page.goto(HOST)
            self.report = self.page.evaluate("""async ([w,lyrics])=>{
              const c=document.querySelector('canvas')
              c.width=w; c.height=w*9/16
              const {createEdition}=await import('./src/core/edition.mjs')
              const m=window.film=await createEdition(c,{lyrics})
              const r=m.report
              window.renderOne=(F,clean=false)=>{
                m.drawFrame(F,{strict:true,clean})
                return c.toDataURL('image/png').split(',')[1]
              }
              return {frames:r.total,checked:r.checked,fps:r.fps,blockers:m.blockers(),
                shots:m.inner.shots.length,panels:m.inner.panels.length,lyrics:m.hasLyrics(),
                fonts:r.fonts.length,outro:r.outro}
            }""", [self.w, self.lyrics])
            r = self.report
            if (self.errors or r["blockers"] or r["frames"] != TOTAL or r["fps"] != FPS
                    or r["checked"] != SONG or r["outro"] != OUTRO or r["shots"] != 79
                    or r["panels"] != 127 or r["fonts"] != 4 or r["lyrics"] != bool(self.lyrics)):
                raise RuntimeError((self.errors, r))
            return self
        except BaseException:
            self.stack.close()
            raise

    def __exit__(self, *args):
        self.stack.close()

    def img(self, frame, clean=False):
        return base64.b64decode(self.page.evaluate("([f,c])=>renderOne(f,c)", [frame, clean]))

    def frames(self, ids):
        rows = list(ids)
        batch = 2 if self.w > 1920 else 5
        for i in range(0, len(rows), batch):
            data = self.page.evaluate("ids=>ids.map(f=>renderOne(f))", rows[i:i+batch])
            for frame in data:
                yield base64.b64decode(frame)
        if self.errors:
            raise RuntimeError(self.errors)

    def check(self, full=False):
        ids = (list(range(TOTAL)) if full else self.page.evaluate("""()=>{
          const frames=new Set()
          for(const item of [...film.panels,...film.details,...film.timing,...film.cards]){
            frames.add(item.a);frames.add((item.a+item.b)>>1);frames.add(item.b-1)
          }
          return [...frames].sort((a,b)=>a-b)
        }"""))
        for i in range(0, len(ids), 200):
            self.page.evaluate("""ids=>{
              for(const f of ids)film.drawFrame(f,{strict:true})
            }""", ids[i:i+200])
        if self.errors:
            raise RuntimeError(self.errors)
        print(f"OK · {len(ids)} frames checked", self.report)


def encode(stage, dest, start, end, audio, crf, preset):
    ff = os.environ.get("MV_FFMPEG") or shutil.which("ffmpeg")
    if not ff:
        raise RuntimeError("Install FFmpeg with libx264, or set MV_FFMPEG")
    duration = (end - start) / FPS
    cmd = [ff, "-v", "error", "-nostdin", "-n", "-f", "image2pipe", "-framerate", str(FPS),
           "-c:v", "png", "-threads", "2", "-i", "pipe:0"]
    if audio and start < SONG:
        audible = (min(SONG, end) - start) / FPS
        cmd += ["-ss", str(start/FPS), "-i", str(audio.resolve()), "-map", "0:v:0", "-map", "1:a:0",
                "-af", f"atrim=duration={audible},asetpts=PTS-STARTPTS,apad,atrim=duration={duration}",
                "-c:a", "aac", "-b:a", "256k", "-ar", "48000"]
    else:
        cmd += ["-map", "0:v:0", "-an"]
    cmd += [
        "-map_metadata", "-1", "-map_chapters", "-1", "-filter_threads", "2",
        "-vf", "scale=in_range=pc:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int+bilinear,"
        "format=yuv420p,setsar=1,setparams=range=tv:color_primaries=bt709:color_trc=iec61966-2-1:colorspace=bt709",
        "-color_range", "tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "iec61966-2-1",
        "-c:v", "libx264", "-preset", preset, "-tune", "animation", "-crf", str(crf), "-profile:v", "high",
        "-level:v", "5.2" if stage.w > 1920 else "4.2", "-maxrate", "110M" if stage.w > 1920 else "48M",
        "-bufsize", "138M" if stage.w > 1920 else "60M", "-threads", "6", "-g", "120",
        "-x264-params", "ref=4:bframes=3:open-gop=0:fast-pskip=0", "-fps_mode", "passthrough",
        "-movie_timescale", "60000", "-video_track_timescale", "60000", "-movflags", "+faststart",
        str(dest.resolve())]
    began = time.monotonic()
    with subprocess.Popen(cmd, stdin=subprocess.PIPE) as proc:
        try:
            for i, png in enumerate(stage.frames(range(start, end)), 1):
                proc.stdin.write(png)
                if i % 120 == 0:
                    print(f"{i}/{end-start} frames · {i/(time.monotonic()-began):.1f} fps", flush=True)
            proc.stdin.close()
            if proc.wait():
                raise RuntimeError(f"FFmpeg failed, status {proc.returncode}")
        except BaseException:
            if proc.poll() is None:
                proc.terminate()
            raise


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--width", type=int, default=1280, help="320–3840, divisible by 16")
    parser.add_argument("--start", type=int, default=0, help="first frame (inclusive)")
    parser.add_argument("--end", type=int, default=TOTAL, help="last boundary (exclusive)")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--frame", type=int, help="export one PNG")
    mode.add_argument("--check", action="store_true", help="test all cut boundaries, no files written")
    mode.add_argument("--check-all", action="store_true", help="draw all frames without encoding")
    parser.add_argument("--out", type=Path, help="new output .mp4 or .png")
    parser.add_argument("--audio", type=Path, help="local soundtrack starting at frame 0")
    parser.add_argument("--lyrics", type=Path, help="local English lyrics, UTF-8 TXT or SRT")
    parser.add_argument("--browser", help="Chrome or Chromium executable, otherwise use Playwright")
    parser.add_argument("--crf", type=int, default=13, choices=range(0, 52), metavar="0..51")
    parser.add_argument("--preset", choices=("veryfast", "fast", "medium", "slow"), default="fast")
    args = parser.parse_args()
    if not 0 <= args.start < args.end <= TOTAL or (args.frame is not None and not 0 <= args.frame < TOTAL):
        parser.error(f"choose frames inside [0, {TOTAL})")
    checking = args.check or args.check_all
    if not checking:
        suffix = ".png" if args.frame is not None else ".mp4"
        if not args.out or args.out.suffix.lower() != suffix or args.out.exists():
            parser.error(f"choose a new --out path ending in {suffix}")
        args.out.parent.mkdir(parents=True, exist_ok=True)
    if args.audio and not args.audio.is_file():
        parser.error("audio file not found")
    text = args.lyrics.read_text(encoding="utf-8-sig") if args.lyrics else ""
    if args.lyrics and not text.strip():
        parser.error("empty lyrics file")
    with Stage(args.width, text, args.browser) as stage:
        if checking:
            stage.check(full=args.check_all)
        elif args.frame is not None:
            with args.out.open("xb") as fp:
                fp.write(stage.img(args.frame))
        else:
            encode(stage, args.out, args.start, args.end, args.audio, args.crf, args.preset)
    if not checking:
        print(args.out)


if __name__ == "__main__":
    main()
