const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>🚀 DevOps CI/CD Pipeline</h1>
        <p>Deployed using Docker & Jenkins</p>
        <p>Status: ✅ Running Successfully</p>
    `);
});

app.listen(3000, '0.0.0.0', () => {
    console.log('Server running on port 3000');
});
