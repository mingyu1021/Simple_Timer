const http = require('http-server');

http.createServer((req, res) => {
    res.readFile("timer.html").then(data => {
        res.end(data)
    }).catch(err => {
        console.err(err);
        res.writeHead(400);
        res.end(err.message);
    })
}).listen(3000);