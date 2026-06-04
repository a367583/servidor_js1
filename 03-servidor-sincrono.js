const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3001;
const FILE_PATH = path.join(__dirname, "index.html");

const server = http.createServer((req, res) => {
  try {
    const contenido = fs.readFileSync(FILE_PATH, "utf-8");
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(contenido);
    console.log(`[SYNC] Archivo enviado correctamente`);
  } catch (err) {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("Error al leer el archivo: " + err.message);
    console.error("[SYNC] Error:", err.message);
  }
});

server.listen(PORT, () => {
  console.log(`Servidor SÍNCRONO corriendo en http://localhost:${PORT}`);
});
