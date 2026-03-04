import fs from "node:fs";
import { Usuarios } from "../interfaces/usuarios";

const DB_PATH = "./src/usuarios.json";

const readDb = () => {
  return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
};

const writeDb = (usuarios: Usuarios[]) => {
  fs.writeFileSync(DB_PATH, JSON.stringify(usuarios));
};

export { readDb, writeDb };
