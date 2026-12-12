import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";

// Validation des données
const emailSchema = z.string().trim().email().toLowerCase();

const passwordSchema = z.string().min(8).refine(p => Buffer.byteLength(p, "utf8") <= 72, "Mot de passe trop long");

const registerSchema = z.object({
    name: z.string().trim().min(2).max(100),
    email: emailSchema,
    password: passwordSchema
});

const loginSchema = z.object({
    email: emailSchema,
    password: z.string().min(1).max(72)
});

// Inscription
export const register = async (req, res, next) => {
    try {
        const result = registerSchema.safeParse(req.body);
        if (!result.success) return res.status(400).json({ message: "Données d'inscription invalides" });

        const { name, email, password } = result.data;
        const existe = await User.findOne({ email });
        if (existe) return res.status(409).json({ message: "Cet email est déjà utilisé" });

        const hash = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hash });

        return res.status(201).json({ message: "Compte créé avec succès", user: { id: user._id, name: user.name, email: user.email } });

    } catch (err) {
        if (err.code === 11000) return res.status(409).json({ message: "Cet email est déjà utilisé" });
        next(err);
    }
};

// Connexion
export const login = async (req, res, next) => {
    try {
        const result = loginSchema.safeParse(req.body);
        if (!result.success) return res.status(400).json({ message: "Données de connexion invalides" });

        const { email, password } = result.data;
        const user = await User.findOne({ email }).select("+password");
        if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ message: "Email ou mot de passe incorrect" });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { algorithm: "HS256", expiresIn: "1h" });

        return res.status(200).json({ message: "Connexion réussie", token, user: { id: user._id, name: user.name, email: user.email } });

    } catch (err) {
        next(err);
    }
};

// Utilisateur connecté
export const getMe = (req, res) => { res.status(200).json(req.user); };