const mongoose = require("mongoose");

const CancionSchema = new mongoose.Schema({
  titulo: String,
  artista: String,
  genero: String,
  duracion: Number,
  popularidad: Number
});

module.exports = mongoose.model("Cancion", CancionSchema);