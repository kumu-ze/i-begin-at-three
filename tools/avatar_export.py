"""Regenerate layered avatars and both square PNG variants using local Chrome."""
from pathlib import Path
import base64,subprocess,sys,os,shutil
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parent
DEST=ROOT.parent/'character'/'clasp'
def main():
    subprocess.run(['node','portraits.mjs',*sys.argv[1:]],cwd=ROOT,check=True)
    selected=sys.argv[1] if len(sys.argv)>1 else None
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('MV_BROWSER'),headless=True,args=['--disable-gpu','--force-color-profile=srgb'])
        page=browser.new_page()
        sheet={}
        for folder in ('Transparent','Background'):
            d=DEST/folder
            d.mkdir(exist_ok=True)
            sheet[folder]=[]
            for file in sorted((DEST/'SVG'/folder).glob('*.svg')):
                svg=file.read_text(encoding='utf8')
                sheet[folder].append(svg)
                if selected is not None and file.stem!=selected:
                    continue
                result=page.evaluate("""async ([src,opaqueBackground])=>{
                    const img=new Image()
                    img.src=URL.createObjectURL(new Blob([src],{type:'image/svg+xml'}))
                    await img.decode()
                    const c=document.createElement('canvas')
                    c.width=c.height=2048
                    const ctx=c.getContext('2d',{alpha:!opaqueBackground,willReadFrequently:true})
                    ctx.drawImage(img,0,0,2048,2048)
                    URL.revokeObjectURL(img.src)
                    const buf=ctx.getImageData(0,0,2048,2048).data
                    let clear=0,opaque=0
                    for(let i=3;i<buf.length;i+=4){clear+=buf[i]===0;opaque+=buf[i]===255}
                    return [c.toDataURL('image/png').split(',')[1],clear,opaque]
                }""",[svg,folder=='Background'])
                png,z,o=result
                if folder=='Background':assert o==2048**2
                else:assert z>2048**2*.09 and o>2048**2*.3
                out=d/(file.stem+'.png')
                raw=base64.b64decode(png)
                ff=os.getenv('MV_FFMPEG') or shutil.which('ffmpeg')
                if folder=='Background' and ff:
                    raw=subprocess.check_output([ff,'-v','error','-nostdin','-f','image2pipe','-i','pipe:0','-frames:v','1','-pix_fmt','rgb24','-compression_level','9','-c:v','png','-f','image2pipe','pipe:1'],input=raw)
                out.write_bytes(raw)
                print(folder,file.stem,'empty',z,'opaque',o)
        for mode in ('gallery',):
            grid=page.evaluate("""async ([sheet,round])=>{
                const c=document.createElement('canvas'),w=round?220:530, gap=round?28:12, n=sheet.Background.length
                c.width=3*w+4*gap;c.height=(round?4:2)*(w+gap)+gap
                const ctx=c.getContext('2d')
                ctx.fillStyle='#0B1B21';ctx.fillRect(0,0,c.width,c.height)
                for(const [i,m] of (round?['Background','Transparent']:['Background']).entries()){
                  for(const [j,src] of sheet[m].entries()){
                    const img=new Image()
                    img.src=URL.createObjectURL(new Blob([src],{type:'image/svg+xml'}));await img.decode()
                    const x=gap+(w+gap)*(j%3),y=gap+(w+gap)*(2*i+Math.floor(j/3))
                    ctx.save();ctx.translate(x,y)
                    if(round){ctx.beginPath();ctx.arc(w/2,w/2,w/2,0,Math.PI*2);ctx.clip()}
                    if(m==='Transparent'){
                        ctx.fillStyle='#FFFFFF';ctx.fillRect(0,0,w,w)
                        ctx.fillStyle='#D8E2E2'
                        for(let x=0;x<w;x+=10)for(let y=(x%20);y<w;y+=20)ctx.fillRect(x,y,10,10)
                    }
                    ctx.drawImage(img,0,0,w,w)
                    ctx.restore();URL.revokeObjectURL(img.src)
                  }
                }
                return c.toDataURL().split(',')[1]
            }""",[sheet,mode=='round'])
            (DEST/('Round-crop.png' if mode=='round' else 'Gallery.png')).write_bytes(base64.b64decode(grid))
        browser.close()
if __name__=='__main__':main()
