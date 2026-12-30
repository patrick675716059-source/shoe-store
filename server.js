const http = require('http');
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Mon site est en ligne sur Render !');
});

server.listen(port, () => {
  console.log(`Serveur démarré sur le port ${port}`);
});