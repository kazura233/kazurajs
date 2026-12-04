const { readFile } = require('node:fs')
const { createServer } = require('node:http')
const { join } = require('node:path')

function startServer(port, directory) {
  const files = {
    '/': [join(__dirname, directory, 'index.html'), 'text/html; charset=utf-8'],
    '/index.html': [join(__dirname, directory, 'index.html'), 'text/html; charset=utf-8'],
    '/proxy.html': [join(__dirname, directory, 'proxy.html'), 'text/html; charset=utf-8'],
    '/web-broadcast.js': [join(__dirname, '../umd/web-broadcast.js'), 'text/javascript; charset=utf-8'],
    '/web-broadcast-proxy.js': [join(__dirname, '../iife/web-broadcast-proxy.js'), 'text/javascript; charset=utf-8'],
  }

  createServer((request, response) => {
    const pathname = new URL(request.url, 'http://localhost').pathname
    const file = Object.hasOwn(files, pathname) && files[pathname]

    if (!file) {
      response.writeHead(404).end('Not found')
      return
    }

    readFile(file[0], (error, content) => {
      if (error) {
        response.writeHead(500).end('Failed to read file')
        return
      }

      response.writeHead(200, { 'Content-Type': file[1] }).end(content)
    })
  }).listen(port, '0.0.0.0', () => {
    console.log(`Example server running at http://127.0.0.1:${port}`)
  })
}

startServer(8181, 'server1')
startServer(8182, 'server2')
