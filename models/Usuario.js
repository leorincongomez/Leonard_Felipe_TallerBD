const mongoose = require("mongoose");

const UsuarioSchema = new mongoose.Schema({
  nombre: String,
  email: String,
  fecha_registro: Date
});

module.exports = mongoose.model("Usuario", UsuarioSchema);