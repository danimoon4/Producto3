const { voluntariados } = require("../data");

const voluntariadosController = {
  obtenerVoluntariados: (req, res) => {
    res.json(voluntariados);
  },

  crearVoluntariado: (req, res) => {
    const nuevoVol = {
      id: voluntariados.length + 1,
      ...req.body
    };
    voluntariados.push(nuevoVol);
    res.json(nuevoVol);
  }
};

module.exports = voluntariadosController;