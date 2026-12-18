const http = require('http')
const fs = require('fs')
const path = require('path')
const types = {'.css':'text/css','.js':'text/javascript','.html':'text/html; charset=utf-8','.woff2':'font/woff2','.png':'image/png','.txt':'text/plain'}
const files = new Map()
for (const name of fs.readdirSync(__dirname)) {
  if (types[path.extname(name)]) files.set('/'+name,name)
}
files.set('/', 'index.html')
files.set('/zonemarketplace/', 'zonemarketplace/index.html')
files.set('/zonemarketplace/index.html', 'zonemarketplace/index.html')
const server = http.createServer((req,res)=>{
  const url = req.url.split('?')[0]
  if(url === '/zonemarketplace') return res.writeHead(302,{Location:'/zonemarketplace/'}).end()
  const file = files.get(url)
  if(!file) return res.writeHead(404).end()
  fs.readFile(path.join(__dirname,file),(err,data)=>{
    if(err) return res.writeHead(404).end()
    res.writeHead(200,{'Content-Type':types[path.extname(file)],'Cache-Control':'no-store'})
    res.end(data)
  })
})
function listen(port){
  server.once('error',err=>{
    if(err.code==='EADDRINUSE' && port<5190) return listen(port+1)
    throw err
  })
  server.listen(port,'127.0.0.1')
}
server.once('listening',()=>console.log('ZONE Marketplace  http://127.0.0.1:'+server.address().port+'/'))
listen(5173)
