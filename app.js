const http = require('http');

const server = http.createServer((req, res) => {
    res.end("Hello Srujan 🚀");
});

server.listen(3000);

