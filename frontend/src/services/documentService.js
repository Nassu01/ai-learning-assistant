import api from "./api.js";

const authheaders = () => ({ Authorization: `Bearer ${sessionStorage.getItem("token")}` });

// ajouter
export const uploaddocument = async (formdata) => { const res = await api.post("/documents", formdata, { headers: authheaders() }); return res.data; };

// récupérer tous
export const getdocuments = async () => { const res = await api.get("/documents", { headers: authheaders() }); return res.data; };

// récupérer un document
export const getdocumentbyid = async (id) => { const res = await api.get(`/documents/${id}`, { headers: authheaders() }); return res.data; };

// récupérer le pdf
export const getdocumentfile = async (id) => { const res = await api.get(`/documents/${id}/file`, { headers: authheaders(), responseType: "blob" }); return res.data; };

// modifier
export const updatedocument = async (id, title) => { const res = await api.patch(`/documents/${id}`, { title }, { headers: authheaders() }); return res.data; };

// supprimer
export const deletedocument = async (id) => { const res = await api.delete(`/documents/${id}`, { headers: authheaders() }); return res.data; };