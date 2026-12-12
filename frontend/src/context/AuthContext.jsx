import { createContext, useState, useEffect, useContext } from "react";
import api from "../services/api.js";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Vérifier la connexion
    useEffect(() => {
        const checkAuth = async () => {
            const token = sessionStorage.getItem("token");
            try {
                if (token) {
                    const res = await api.get("/auth/me", { headers: { Authorization: `Bearer ${token}` } });
                    setUser(res.data);
                }
            } catch {
                sessionStorage.removeItem("token");
                setUser(null);
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);

    // Inscription
    const register = async (name, email, password) => {
        const res = await api.post("/auth/register", { name, email, password });
        return res.data;
    };

    // Connexion
    const login = async (email, password) => {
        const res = await api.post("/auth/login", { email, password });
        sessionStorage.setItem("token", res.data.token);
        setUser(res.data.user);
    };

    // Déconnexion
    const logout = () => {
        sessionStorage.removeItem("token");
        setUser(null);
    };

    return <AuthContext.Provider value={{ user, loading, register, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() { return useContext(AuthContext); }