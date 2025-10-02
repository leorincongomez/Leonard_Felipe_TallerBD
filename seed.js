// seed.js
const mongoose = require("mongoose");

// Conexión a tu base de datos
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

// Canciones a insertar
const canciones = [
  { titulo: "Yellow", artista: "Coldplay", genero: "Rock Alternativo", duracion: 270, popularidad: 9.1 },
  { titulo: "Shape of You", artista: "Ed Sheeran", genero: "Pop", duracion: 240, popularidad: 9.3 },
  { titulo: "Bohemian Rhapsody", artista: "Queen", genero: "Rock", duracion: 355, popularidad: 9.8 },
  { titulo: "Blinding Lights", artista: "The Weeknd", genero: "Synthpop", duracion: 200, popularidad: 9.0 },
  { titulo: "Despacito", artista: "Luis Fonsi", genero: "Reggaeton", duracion: 229, popularidad: 8.5 }
];

async function run() {
  try {
    await Cancion.insertMany(canciones);
    console.log("🎵 Canciones insertadas correctamente");
  } catch (err) {
    console.error("❌ Error al insertar canciones:", err);
  } finally {
    mongoose.connection.close();
  }
}

run();