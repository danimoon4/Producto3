const { usuarios } = require("../data");

const usuariosController = {
  obtenerUsuarios: (req, res) => {
    res.json(usuarios);
  },

  crearUsuario: (req, res) => {
    const nuevoUsuario = {
      id: usuarios.length + 1,
      ...req.body
    };
    usuarios.push(nuevoUsuario);
    res.json(nuevoUsuario);
  }
};

module.exports = usuariosController;