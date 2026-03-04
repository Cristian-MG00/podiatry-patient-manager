export const commands = [
  { comando: "lista", descripcion: "Muestra la lista de usuarios" },
  {
    comando: "buscarUsuario",
    descripcion: "busca un usuario mediante un email proporcionado",
    paramteros: "email",
  },
  {
    comando: "borrarUsuario",
    descripcion: "borra un usuario mediante un email proporcionado",
    paramteros: "email",
  },
  {
    comando: "agregarUsuario",
    descripcion: "agrega un nuevo usuario mediante un email y un nombre",
    paramteros: "email y nombre",
  },
  {
    comando: "actualizarUsuario",
    descripcion:
      "actualiza un usuario mediante un email actual y los nuevos email y nombre",
    paramteros: "email actual, nuevo email y/o nuevo nombre",
  },
];
