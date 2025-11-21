const https = require('https');
const fs = require('fs');

// HTTPS options
const options = {
  key: fs.readFileSync('key.pem'),
  cert: fs.readFileSync('cert.pem')
};

// Create an HTTPS server
const server = https.createServer(options, (req, res) => {
    // Set the content type to HTML
    res.writeHead(200, { 'Content-Type': 'text/html' });

    // Read and serve the index.html file
    fs.readFile('index.html', (err, data) => {
        // fs.readFile('./under_development/freeworld.html', (err, data) => {
        if (err) {
            res.writeHead(500);
            return res.end('Error loading index.html');
        }
        res.end(data);
    });
});

const port = 8443; // Standard port for HTTPS (often 443, but 8443 is common for development)
server.listen(port, () => {
    console.log(`HTTPS server is running on https://localhost:${port}`);
});