// Serve dev/ over http so a browser can open the layout checks.
//
//   node dev/serve.cjs [port]     (default 8899)
//
// Playwright refuses file:// URLs, so the mock pages are opened from here.

const http = require('http')
const fs = require('fs')
const path = require('path')

const root = __dirname
const port = Number(process.argv[2] || 8899)

http.createServer((request, response) => {
  const name = (request.url || '/').split('?')[0] === '/' ? '/panel.html' : (request.url || '/').split('?')[0]
  const file = path.join(root, path.basename(name))
  fs.readFile(file, (error, data) => {
    if (error) {
      response.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' })
      response.end('not found: ' + name)
      return
    }
    const type = file.endsWith('.html') ? 'text/html; charset=utf-8' : 'text/plain; charset=utf-8'
    response.writeHead(200, { 'content-type': type })
    response.end(data)
  })
}).listen(port, '127.0.0.1', () => {
  console.log('serving ' + root + ' on http://127.0.0.1:' + port + '/')
})
