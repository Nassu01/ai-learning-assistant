import { Link } from "react-router-dom";

function DocumentCard({ document, onupdate, ondelete }) {
    return (
        <div className="bg-white p-5 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold">{document.title}</h3>
            <p className="text-gray-500 text-sm mt-2">Document PDF</p>

            <div className="flex flex-wrap gap-2 mt-4">
                <Link to={`/documents/${document._id}`} className="bg-black text-white px-3 py-2 rounded hover:bg-gray-800">Consulter</Link>
                <button onClick={() => onupdate(document)} className="border border-gray-300 px-3 py-2 rounded cursor-pointer">Modifier</button>
                <button onClick={() => ondelete(document._id)} className="border border-red-500 text-red-600 px-3 py-2 rounded cursor-pointer">Supprimer</button>
            </div>
        </div>
    );
}

export default DocumentCard;