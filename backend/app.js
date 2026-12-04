const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Configuración de CORS
const allowedOrigins = [
    "http://localhost:5173",
    "http://clinica-bienestar.duckdns.org"
];

app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// Importamos rutas
const pacienteRoutes = require("./routes/pacienteRoutes");
const authRoutes = require("./routes/authRoutes");
const citasRoutes = require("./routes/citasRoutes");
const medicosRoutes = require("./routes/medicosRoutes");
const estadisticasRoutes = require("./routes/estadisticasRoutes");

// Usamos rutas
app.use("/api/medicos", medicosRoutes);
app.use("/api/paciente", pacienteRoutes);
app.use("/api", authRoutes);
app.use("/api/citas", citasRoutes);
app.use("/api/estadisticas", estadisticasRoutes);

// Ruta para comprobar que el servidor está vivo
app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en ${PORT}`);
    });
}

module.exports = app;