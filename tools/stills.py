"""Render unlettered storyboard plates directly from the same drawing functions."""
import base64
import json
from render import ROOT, Stage, SONG

dest = ROOT / "docs" / "frames"
dest.mkdir(exist_ok=True, parents=True)
panels = json.loads((ROOT / "src/core/data/panels.json").read_text(encoding="utf-8"))["cuts"]
frames = [(row["n"], row["still"]) for row in panels] + [("END", SONG+175)]
with Stage(480) as stage:
    for key, frame in frames:
        data = stage.page.evaluate("""f=>{
          film.drawFrame(f,{strict:true,clean:true})
          return film.canvas.toDataURL('image/jpeg',.91).split(',')[1]
        }""", frame)
        (dest / (key+".jpg")).write_bytes(base64.b64decode(data))
print(f"Wrote {len(frames)} storyboard frames to {dest}")
