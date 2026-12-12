import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
    const auth = req.headers.authorization;
    if (!auth?.startsWith("Bearer ")) return res.status(401).json({ message: "Token manquant" });

    const token = auth.split(" ")[1];
    let decoded;

    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
    } catch {
        return res.status(401).json({ message: "Token invalide ou expiré" });
    }

    try {
        const user = await User.findById(decoded.id);
        if (!user) return res.status(401).json({ message: "Utilisateur introuvable" });

        req.user = { id: user._id, name: user.name, email: user.email };
        next();
    } catch (err) {
        next(err);
    }
};

export default protect;