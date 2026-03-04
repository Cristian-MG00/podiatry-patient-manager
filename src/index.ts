import fs from "node:fs";
import { Usuarios } from "./interfaces/usuarios";
import { readDb } from "./db/connection";
import { main } from "./controllers/controller";
import http from "node:http";

const readPatients = fs.readFileSync("./src/data/users.json", "utf-8");

// creo el puerto
const PORT = 3000;
// creo el servicio con http
const server = http.createServer((request, response) => {
  response.setHeader("Access-Control-Allow-Origin", "http://127.0.0.1:5500");

  console.log(request.url);

  response.writeHead(200, { "Content-Type": "application/json" });
  response.end(readPatients);
});
// para arrancarlo lo pongo en escucha a traves del puerto
server.listen(PORT, () => {
  console.log(`Servidor en escucha en el puerto http://localhost:${PORT}`);
});

// const usuarios: Usuarios[] = readDb();
// const number: number = +process.argv[3];
// const name: string = process.argv[4];

// main(usuarios, number, name);
