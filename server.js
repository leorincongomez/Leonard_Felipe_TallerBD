// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Conexión a MongoDB local
mongoose.connect("mongodb://127.0.0.1:27017/mimusica")
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch(err => console.error("❌ Error al conectar a MongoDB:", err));

// Modelo de Canción
const Cancion = mongoose.model("Cancion", {
  titulo: String,
  artista: String,
  genero: String,
  duracion: Number,
  popularidad: Number,
});

// --- RUTAS CRUD ---
// 1. GET - obtener todas las canciones
app.get("/canciones", async (req, res) => {
  try {
    const canciones = await Cancion.find();
    res.json(canciones);
  } catch (err) {
    res.status(500).json({ error: "Error al obtener canciones" });
  }
});

// 2. POST - crear nueva canción
app.post("/canciones", async (req, res) => {
  try {
    const nuevaCancion = new Cancion(req.body);
    await nuevaCancion.save();
    res.json(nuevaCancion);
  } catch (err) {
    res.status(500).json({ error: "Error al crear la canción" });
  }
});

// 3. PUT - actualizar una canción por id
app.put("/canciones/:id", async (req, res) => {
  try {
    const cancion = await Cancion.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!cancion) return res.status(404).json({ error: "Canción no encontrada" });
    res.json(cancion);
  } catch (err) {
    res.status(500).json({ error: "Error al actualizar la canción" });
  }
});

// 4. DELETE - eliminar una canción por id
app.delete("/canciones/:id", async (req, res) => {
  try {
    const cancion = await Cancion.findByIdAndDelete(req.params.id);
    if (!cancion) return res.status(404).json({ error: "Canción no encontrada" });
    res.json({ message: "✅ Canción eliminada" });
  } catch (err) {
    res.status(500).json({ error: "Error al eliminar la canción" });
  }
});

// Servidor
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));