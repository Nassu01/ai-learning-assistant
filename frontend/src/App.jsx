import { Routes, Route, Navigate } from "react-router-dom";
import Auth from "./pages/Auth.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import { useAuth } from "./context/AuthContext.jsx";
import Documents from "./pages/Documents.jsx";
import DocumentDetails from "./pages/DocumentDetails.jsx";

function App() {
    const { user, loading } = useAuth();

    if (loading) return <p>Chargement...</p>;

    return (
        <Routes>
            <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
            <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Auth key="register" isRegister={true} />} />
            <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <Auth key="login" isRegister={false} />} />
            <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
            <Route path="/documents" element={user ? <Documents /> : <Navigate to="/login" replace />} />
            <Route path="/documents/:id" element={user ? <DocumentDetails /> : <Navigate to="/login" replace />} />
        </Routes>
    );
}

export default App;