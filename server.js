const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    let url = req.url;
    let filePath = '';

    if (url === '/' || url === '/home') {
        filePath = './HTML/home.html';
    } else if (url === '/sobre') {
        filePath = './HTML/sobre.html';
    } else if (url === '/servicos') {
        filePath = './HTML/servicos.html';
    } else {
        filePath = '.' + url;
    }

    const ext = path.extname(filePath);
    
    const mimeTypes = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.png': 'image/png',
        '.jpg': 'image/jpeg'
    };

    res.setHeader('Content-Type', mimeTypes[ext] || 'text/html');

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.statusCode = 404;
            fs.readFile('./HTML/404.html', (err404, data404) => {
                res.end(data404 || '404 Not Found');
            });
        } else {
            res.statusCode = 200;
            res.end(data);
        }
    });
});

server.listen(3000, 'localhost', () => {
    console.log('Servidor rodando em http://localhost:3000');
});