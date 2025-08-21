const http = require('http')

const port = 8080;

const server = http.createServer((req, res) => {
    if (req.url == '/home') {
        res.writeHead(200, { 'Content-Type': 'text.html' });
        res.end('<h1>home page</h1>');
    }

    if (req.url == '/users') {
        const users = [
            {
                name: 'John',
                email: 'john@gmail.com'
            },
            {
                name: 'Jana',
                email: 'jana@gmail.com'
            }
        ];

        res.writeHead(200, { 'Content-Type': 'Application/json' });
        res.end(JSON.stringify(users));
    }
});

server.listen(port, () => console.log('Rodando na Porta ' + port + '!'));