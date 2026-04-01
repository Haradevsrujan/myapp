const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>🚀 DevOps CI/CD Pipeline</h1>
        <p>Deployed using Docker & Jenkins</p>
        <p>Status: ✅ Running Successfully</p>
    `);
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});const http = require('http');

const server = http.createServer((req, res) => {
    res.end("Hello Srujan 🚀");
});

server.listen(3000);

