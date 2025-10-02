const mongoose = require("mongoose");

const HistorialSchema = new mongoose.Schema({
  usuario_id: { type: mongoose.Schema.Types.ObjectId, ref: "Usuario" },
  cancion_id: { type: mongoose.Schema.Types.ObjectId, ref: "Cancion" },
  fecha: Date,
  veces_reproducida: Number
});

module.exports = mongoose.model("Historial", HistorialSchema);