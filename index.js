const express = require("express");
const app = express();

app.use(express.json());

// Rutas
const usuariosRoutes = require("./routes/usuarios");
const voluntariadosRoutes = require("./routes/voluntariados");

app.use("/usuarios", usuariosRoutes);
app.use("/voluntariados", voluntariadosRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});