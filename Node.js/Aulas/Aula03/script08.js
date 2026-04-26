let http = require('http')
let url = require('url')

http.createServer(
  function(req, res) {
    res.writeHead(200, {'Content-Type':'text/html; charset=UTF-8'})

    let endereco = `http://localhost:3000${req.url}`
    let dados = url.parse(endereco, true)

    res.write('<html>')
    res.write('<head>')
    res.write('<title>Aula de Node.js</title>')
    res.write('</head>')
    res.write('<body>')
    res.write('<h1>Barra de Endereço</h1>')
    res.write(`<p>Endereço completo: ${endereco}</p>`)
    res.write(`<p>Domínio principal: ${dados.host}</p>`)
    res.write(`<p>Subdomínio: ${dados.pathname}</p>`)
    res.write(`<p>Argumentos: ${dados.search}</p>`)
    res.write('</body>')
    res.write('</html>')

    res.end()
  }
).listen(3000)

console.log('Servidor em operação na porta 3000. Pressione Ctrl + C para derrubar.')