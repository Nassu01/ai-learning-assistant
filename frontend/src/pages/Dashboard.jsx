import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate, Link } from "react-router-dom";

function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handlelogout = () => { logout(); navigate("/login"); };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <h1 className="text-3xl font-bold mb-6">AI Learning Assistant</h1>

            <div className="bg-white p-6 rounded-lg shadow-sm max-w-xl">
                <h2 className="text-xl font-semibold mb-2">Bienvenue, {user?.name}</h2>
                <p className="text-gray-600 mb-6">Email : {user?.email}</p>

                <div className="flex gap-4">
                    <Link to="/documents" className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800">Mes documents</Link>
                    <button onClick={handlelogout} className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-100 cursor-pointer">Déconnexion</button>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;