import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div>
            <h1>AI Learning Assistant</h1>
            <h2>Bienvenue, {user?.name}</h2>
            <p>Email : {user?.email}</p>
            <button onClick={handleLogout}>Déconnexion</button>
        </div>
    );
}

export default Dashboard;