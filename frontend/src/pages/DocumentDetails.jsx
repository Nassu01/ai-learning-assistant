import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getdocumentbyid, getdocumentfile } from "../services/documentService.js";

function DocumentDetails() {
    const { id } = useParams();

    const [document, setdocument] = useState(null);
    const [pdfurl, setpdfurl] = useState("");
    const [error, seterror] = useState("");
    const [loading, setloading] = useState(true);

    useEffect(() => {
        let objecturl;
        let active = true;

        const loaddocument = async () => {
            setloading(true);
            seterror("");
            setpdfurl("");
            setdocument(null);

            try {
                const data = await getdocumentbyid(id);
                const file = await getdocumentfile(id);

                if (!active) return;

                objecturl = URL.createObjectURL(file);
                setdocument(data);
                setpdfurl(objecturl);

            } catch (err) { if (active) seterror("Impossible de charger le document"); }
            finally { if (active) setloading(false); }
        };

        loaddocument();

        return () => { active = false; if (objecturl) URL.revokeObjectURL(objecturl); };

    }, [id]);

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <Link to="/documents" className="border border-gray-300 px-4 py-2 rounded hover:bg-gray-200">Retour aux documents</Link>

            {loading && <p className="mt-6">Chargement...</p>}
            {error && <p className="text-red-600 mt-6">{error}</p>}
            {document && <h1 className="text-3xl font-bold my-6">{document.title}</h1>}
            {pdfurl && <iframe src={pdfurl} title={document?.title} className="w-full h-[80vh] border border-gray-300 rounded" />}
        </div>
    );
}

export default DocumentDetails;