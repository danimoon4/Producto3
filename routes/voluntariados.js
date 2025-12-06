const express = require("express");
const router = express.Router();
const voluntariadosController = require("../controllers/voluntariadosController");

router.get("/", voluntariadosController.obtenerVoluntariados);
router.post("/", voluntariadosController.crearVoluntariado);

module.exports = router;