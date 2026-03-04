import fs from "node:fs";
import { Usuarios } from "../interfaces/usuarios";
// import { encontrarUsuario } from "../utils/encontrarUsuario";
import { readDb, writeDb } from "../db/connection";
import { commands } from "../utils/commands";
import mongoose, { Schema, Document } from "mongoose";
import { after } from "node:test";

const URI_DB = "mongodb://localhost:27017/office_db";

const connectDB = async (URI: string) => {
  try {
    await mongoose.connect(URI);
    console.log("✅ Conectado a mongoDB");
  } catch (error) {
    const e = error as Error;
    console.log("❌ Error al conectarse a mongoDB", e.name);
    process.exit(1);
  }
};

interface IPatient {
  name: string;
  number: number;
}

// esquema que aplica sobre las entidades en la db
const PatientSchema = new Schema<IPatient>(
  {
    name: { type: String, required: true },
    number: { type: Number, require: true, unique: true },
  },
  {
    versionKey: false,
  },
);

const Patient = mongoose.model<IPatient>("Patient", PatientSchema);

const accion: string = process.argv[2];

if (!accion) {
  console.log("Ingresa la accion que deseas realizar");
  process.exit(1);
}

const main = async (usuarios: Usuarios[], number: number, name: string) => {
  await connectDB(URI_DB);
  switch (accion) {
    case "info":
      console.log("------ Comandos válidos -------");

      console.table(commands);

      break;
    case "lista":
      const patients: IPatient[] = await Patient.find();
      console.log(patients);
      break;
    case "buscarUsuario":
      // validacion
      if (!number) {
        console.log(
          "Debes ingresar un numero de whatsapp para buscar un usuario",
        );
        break;
      }
      // busqueda en mongoDB
      // busqueda insensitiva ej: name: new RegExp(`${name}$`, "i")
      const usuarioEncontrado = await Patient.findOne({ number });

      if (!usuarioEncontrado) {
        console.log("El usuario no esta en la lista");
      } else {
        console.log("ususario encontrado -> ", usuarioEncontrado);
      }

      break;
    case "borrarUsuario":
      if (!number) {
        console.log(
          "Debes ingresar un numero de whatsapp para borrar un usuario",
        );
        break;
      }
      const usuarioBorrado = await Patient.findOneAndDelete({ number });

      if (!usuarioBorrado) {
        console.log("El usuario no existe en la base de datos");
        break;
      }

      console.log(`Usuario borrado con exito: ${usuarioBorrado}`);

      break;
    case "agregarUsuario":
      if (!number || !name) {
        console.log(
          "Debes usar un numero y un nombre válidos para agregar un usuario",
        );
        break;
      }

      const exists = await Patient.findOne({ number });

      if (exists) {
        console.log("el usuario ya se encuentra en la lista");
        break;
      }

      const newPatient = new Patient({ name: name.toLowerCase(), number });

      await newPatient.save();

      console.log("Nuevo usuario agregado: ", newPatient);

      break;
    case "actualizarUsuario":
      const numberToUpdate: number = parseInt(process.argv[4]);
      const nameToUpdate: string = process.argv[5];

      if (!number || !numberToUpdate || !nameToUpdate) {
        console.log(
          "Tenes que ingresar el número del usuario a actualizar, y los nuevos datos: nuevo numero y nuevo nombre (si cambias un solo dato, el otro en el otro va el dato actual)",
        );
        break;
      }

      // findOneAndUpdate devuelve el objeto actualizado o null si no lo encuentra
      const updatedPatient = await Patient.findOneAndUpdate(
        // filtro
        { number: number },
        // actualizacion
        { number: numberToUpdate, name: nameToUpdate.toLocaleLowerCase() },
        // esto me devuleve la nueva version y no la anterior
        { returnDocument: "after" },
      );

      console.log(updatedPatient || "No existe el usuario a actualizar");

      break;

    case "":
      console.log(
        "Ingresa la accion que queres realizar y los parametros necesarios",
      );
      break;

    default:
      console.log("Comando inválido");
  }

  process.exit(1);
};

export { main };
