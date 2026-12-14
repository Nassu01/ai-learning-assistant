import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import {
    getDocumentById,
    getDocumentFile
} from "../services/documentService.js";

function DocumentDetails() {
    const { id } = useParams();

    const [document, setDocument] = useState(null);
    const [pdfUrl, setPdfUrl] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let objectUrl;
        let active = true;

        const loadDocument = async () => {
            setLoading(true);
            setError("");
            setPdfUrl("");
            setDocument(null);

            try {
                const data = await getDocumentById(id);
                const file = await getDocumentFile(id);

                if (!active) return;

                objectUrl = URL.createObjectURL(file);

                setDocument(data);
                setPdfUrl(objectUrl);

            } catch (err) {
                if (active) {
                    setError("Impossible de charger le document");
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        loadDocument();

        return () => {
            active = false;

            if (objectUrl) {
                URL.revokeObjectURL(objectUrl);
            }
        };

    }, [id]);

    return (
        <div className="min-h-screen bg-gray-100 p-8">

            <Link
                to="/documents"
                className="border border-gray-300 px-4 py-2 rounded"
            >
                Retour aux documents
            </Link>

            {loading && (
                <p className="mt-6">Chargement...</p>
            )}

            {error && (
                <p className="text-red-600 mt-6">
                    {error}
                </p>
            )}

            {document && (
                <h1 className="text-3xl font-bold my-6">
                    {document.title}
                </h1>
            )}

            {pdfUrl && (
                <iframe
                    src={pdfUrl}
                    title={document?.title}
                    className="w-full h-[80vh] border border-gray-300 rounded"
                />
            )}

        </div>
    );
}

export default DocumentDetails;