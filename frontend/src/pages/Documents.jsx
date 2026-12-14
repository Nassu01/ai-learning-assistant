import { Link } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import DocumentCard from "../components/DocumentCard.jsx";
import { uploaddocument, getdocuments, updatedocument, deletedocument } from "../services/documentService.js";

function Documents() {
    const [title, settitle] = useState("");
    const [file, setfile] = useState(null);
    const [documents, setdocuments] = useState([]);
    const [message, setmessage] = useState("");
    const [error, seterror] = useState("");
    const [loading, setloading] = useState(false);

    // read
    const loaddocuments = useCallback(async () => { try { setdocuments(await getdocuments()); } catch (err) { seterror(err.response?.data?.message || "Erreur de récupération des documents"); } }, []);

    useEffect(() => { loaddocuments(); }, [loaddocuments]);

    // create
    const handlesubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        seterror("");
        setmessage("");

        if (!file) return seterror("Veuillez sélectionner un fichier PDF");
        if (file.size > 10 * 1024 * 1024) return seterror("Le fichier ne doit pas dépasser 10 Mo");

        setloading(true);

        const formdata = new FormData();
        formdata.append("title", title);
        formdata.append("file", file);

        try {
            await uploaddocument(formdata);
            setmessage("Document ajouté avec succès");
            settitle("");
            setfile(null);
            form.reset();
            await loaddocuments();
        } catch (err) { seterror(err.response?.data?.message || "Erreur lors de l'importation"); }
        finally { setloading(false); }
    };

    // update
    const handleupdate = async (doc) => {
        const newtitle = window.prompt("Nouveau titre :", doc.title);
        if (newtitle === null) return;

        seterror("");
        setmessage("");

        if (newtitle.trim().length < 2 || newtitle.trim().length > 100) return seterror("Le titre doit contenir entre 2 et 100 caractères");

        try {
            await updatedocument(doc._id, newtitle.trim());
            setmessage("Document modifié avec succès");
            await loaddocuments();
        } catch (err) { seterror(err.response?.data?.message || "Erreur lors de la modification"); }
    };

    // delete
    const handledelete = async (id) => {
        const confirmed = window.confirm("Voulez-vous vraiment supprimer ce document ?");
        if (!confirmed) return;

        seterror("");
        setmessage("");

        try {
            await deletedocument(id);
            setmessage("Document supprimé avec succès");
        } catch (err) { seterror(err.response?.data?.message || "Erreur lors de la suppression"); }
        finally { await loaddocuments(); }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-bold">Mes documents</h1>
                <Link to="/dashboard" className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-200">Retour</Link>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm max-w-xl">
                <h2 className="text-xl font-semibold mb-4">Importer un document PDF</h2>

                <form onSubmit={handlesubmit} className="space-y-4">
                    <div>
                        <label htmlFor="title" className="block mb-1">Titre du document :</label>
                        <input id="title" type="text" value={title} onChange={e => settitle(e.target.value)} className="w-full border border-gray-300 rounded p-2" placeholder="Ex : Cours JavaScript" minLength={2} maxLength={100} required />
                    </div>

                    <div>
                        <label htmlFor="file" className="block mb-1">Fichier PDF :</label>
                        <input id="file" type="file" accept=".pdf,application/pdf" onChange={e => setfile(e.target.files[0])} className="w-full border border-gray-300 rounded p-2 file:bg-gray-200 file:px-3 file:py-1 file:rounded file:mr-3 file:cursor-pointer" required />
                        <p className="text-sm text-gray-500 mt-1">Format PDF uniquement — Maximum 10 Mo</p>
                    </div>

                    <button type="submit" disabled={loading} className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 cursor-pointer disabled:opacity-50">{loading ? "Importation..." : "Importer le PDF"}</button>
                </form>
            </div>

            {error && <p className="text-red-600 mt-4">{error}</p>}
            {message && <p className="text-green-600 mt-4">{message}</p>}

            <h2 className="text-xl font-semibold mt-8 mb-4">Liste des documents ({documents.length})</h2>

            {documents.length === 0 ? (
                <p className="text-gray-500">Aucun document disponible.</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {documents.map(doc => <DocumentCard key={doc._id} document={doc} onupdate={handleupdate} ondelete={handledelete} />)}
                </div>
            )}
        </div>
    );
}

export default Documents;