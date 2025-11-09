const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end("<h1>Bonjour Node!!!!</h1>\n");
});

server.listen(3000, () => {
  console.log("Serveur en écoute sur http://localhost:3000");
});
