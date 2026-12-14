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
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">

            <div className="bg-white p-8 rounded-lg shadow-sm w-full max-w-md">

                <h1 className="text-2xl font-bold text-center mb-2">
                    AI Learning Assistant
                </h1>

                <h2 className="text-xl text-center mb-6">
                    {isRegister ? "Inscription" : "Connexion"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">

                    {isRegister && (
                        <div>
                            <label htmlFor="name" className="block mb-1">
                                Nom :
                            </label>

                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                className="w-full border border-gray-300 rounded p-2"
                                required
                            />
                        </div>
                    )}

                    <div>
                        <label htmlFor="email" className="block mb-1">
                            Email :
                        </label>

                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            className="w-full border border-gray-300 rounded p-2"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block mb-1">
                            Mot de passe :
                        </label>

                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            className="w-full border border-gray-300 rounded p-2"
                            minLength={8}
                            required
                        />
                    </div>

                    {error && (
                        <p className="text-red-600 text-sm">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-black text-white py-2 rounded hover:bg-gray-800 cursor-pointer disabled:opacity-50"
                    >
                        {loading ? "Chargement..." : isRegister ? "S'inscrire" : "Se connecter"}
                    </button>

                </form>

                <div className="text-center mt-6">

                    <p className="text-gray-600 text-sm">
                        {isRegister ? "Déjà un compte ?" : "Pas encore de compte ?"}
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate(isRegister ? "/login" : "/register")}
                        className="font-medium underline mt-2 cursor-pointer"
                    >
                        {isRegister ? "Se connecter" : "Créer un compte"}
                    </button>

                </div>

            </div>
        </div>
    );
}

export default Auth;