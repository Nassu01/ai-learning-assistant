import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

function Auth({ isRegister = false }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const { register, login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            if (isRegister) {
                await register(name, email, password);
                navigate("/login");
            } else {
                await login(email, password);
                navigate("/dashboard");
            }
        } catch (err) {
            setError(err.response?.data?.message || "Une erreur est survenue");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h1>{isRegister ? "Inscription" : "Connexion"}</h1>

            <form onSubmit={handleSubmit}>
                {isRegister && (
                    <div>
                        <label htmlFor="name">Nom :</label><br />
                        <input id="name" type="text" value={name} onChange={e => setName(e.target.value)} required />
                    </div>
                )}

                <div>
                    <label htmlFor="email">Email :</label><br />
                    <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                </div>

                <div>
                    <label htmlFor="password">Mot de passe :</label><br />
                    <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} minLength={8} required />
                </div>

                {error && <p>{error}</p>}
                <br />

                <button type="submit" disabled={loading}>
                    {loading ? "Chargement..." : isRegister ? "S'inscrire" : "Se connecter"}
                </button>
            </form>

            <p>{isRegister ? "Déjà un compte ?" : "Pas encore de compte ?"}</p>

            <button type="button" onClick={() => navigate(isRegister ? "/login" : "/register")}>
                {isRegister ? "Se connecter" : "Créer un compte"}
            </button>
        </div>
    );
}

export default Auth;