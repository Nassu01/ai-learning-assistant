import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import User from "./models/User.js";
import documentRoutes from "./routes/documentRoutes.js";

dotenv.config();

if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET manquant");

const app = express();
const port = process.env.PORT || 8000;

// Middlewares
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Route de test
app.get("/", (req, res) => { res.send("AI Learning Assistant API is running"); });

app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);

// Gestion des erreurs
app.use((err, req, res, next) => {
    console.error(err.message);
    res.status(err.status === 400 ? 400 : 500).json({ message: "Une erreur est survenue" });
});

// Connexion et démarrage
connectDB().then(async () => {
    await User.init();
    app.listen(port, () => { console.log(`Server running on port ${port}`); });
}).catch(err => {
    console.error(err.message);
    process.exit(1);
});