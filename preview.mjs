// No packages, uploads, external fonts or directory listing.
import {createServer} from 'node:http'
import {readFile,realpath} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {join,sep,extname} from 'node:path'

const root=await realpath(fileURLToPath(new URL('.',import.meta.url)))
const port=Number(process.argv[2]??4173)
if(!Number.isInteger(port)||port<0||port>65535)throw Error('Usage: node preview.mjs [port]')
const mime={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8',
  '.css':'text/css; charset=utf-8','.json':'application/json','.ttf':'font/ttf','.txt':'text/plain; charset=utf-8'}

const app=createServer(async(req,res)=>{
  const fail=code=>{res.writeHead(code);res.end()}
  if(!['GET','HEAD'].includes(req.method))return fail(405)
  try{
    const u=new URL(req.url,'http://127.0.0.1')
    const path=u.pathname==='/'?'/index.html':decodeURIComponent(u.pathname)
    if(path!=='/index.html'&&!/^\/src\/(?:[\w-]+\/)*[\w-]+\.(?:mjs|css|json|ttf|txt)$/.test(path))return fail(404)
    const file=await realpath(join(root,path))
    if(file!==join(root,'index.html')&&!file.startsWith(join(root,'src')+sep))return fail(404)
    const data=await readFile(file)
    res.writeHead(200,{
      'Content-Type':mime[extname(file)],'Content-Length':data.length,'Cache-Control':'no-cache',
      'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
      'Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"
    })
    res.end(req.method==='HEAD'?undefined:data)
  }catch{fail(404)}
})
app.on('error',err=>{
  console.error(err.code==='EADDRINUSE'?'端口已占用，试试 node preview.mjs 0':err.message)
  process.exitCode=1
})
app.listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+app.address().port+'/'))
