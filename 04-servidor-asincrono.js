const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3002;
const FILE_PATH = path.join(__dirname, "index.html");

const server = http.createServer((req, res) => {
  fs.readFile(FILE_PATH, "utf-8", (err, contenido) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Error al leer el archivo: " + err.message);
      console.error("[ASYNC] Error:", err.message);
      return;
    }
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(contenido);
    console.log(`[ASYNC] Archivo enviado correctamente`);
  });
});

server.listen(PORT, () => {
  console.log(`Servidor ASÍNCRONO corriendo en http://localhost:${PORT}`);
});
