
import document from "../models/Document.js";
import { z } from "zod";
import { mkdir, writeFile, unlink } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";

const schemadocument = z.object({ title: z.string().trim().min(2).max(100) });

const documentfilter = (req) => ({ _id: req.params.id, userId: req.user.id });

export const uploaddocument = async (req, res, next) => {
  try {
    const result = schemadocument.safeParse(req.body);
    if (!result.success) return res.status(400).json({ message: "Titre invalide" });

    if (!req.file || req.file.buffer.subarray(0, 5).toString() !== "%PDF-") return res.status(400).json({ message: "Veuillez sélectionner un fichier PDF" });

    const filename = randomUUID() + ".pdf";
    const directory = new URL("../uploads/", import.meta.url);
    const destination = new URL(filename, directory);

    await mkdir(directory, { recursive: true });
    await writeFile(destination, req.file.buffer);

    let doc;

    try {
      doc = await document.create({ title: result.data.title, filePath: "uploads/" + filename, userId: req.user.id });
    } catch (error) {
      await unlink(destination).catch(() => {});
      throw error;
    }

    res.status(201).json(doc);
  } catch (error) { next(error); }
};

export const getdocuments = async (req, res, next) => {
  try {
    const docs = await document.find({ userId: req.user.id });
    res.status(200).json(docs);
  } catch (error) { next(error); }
};

export const getdocumentbyid = async (req, res, next) => {
  try {
    const doc = await document.findOne(documentfilter(req));
    if (!doc) return res.status(404).json({ message: "Document introuvable" });
    res.status(200).json(doc);
  } catch (error) { next(error); }
};

export const getdocumentfile = async (req, res, next) => {
  try {
    const doc = await document.findOne(documentfilter(req));
    if (!doc) return res.status(404).json({ message: "Document introuvable" });

    const filepath = fileURLToPath(new URL("../" + doc.filePath, import.meta.url));

    res.sendFile(filepath, { headers: { "Content-Type": "application/pdf", "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" } });
  } catch (error) { next(error); }
};

export const updatedocument = async (req, res, next) => {
  try {
    const result = schemadocument.safeParse(req.body);
    if (!result.success) return res.status(400).json({ message: "Titre invalide" });

    const doc = await document.findOneAndUpdate(documentfilter(req), { title: result.data.title }, { new: true, runValidators: true });

    if (!doc) return res.status(404).json({ message: "Document introuvable" });
    res.status(200).json(doc);
  } catch (error) { next(error); }
};

export const deletedocument = async (req, res, next) => {
  try {
    const doc = await document.findOneAndDelete(documentfilter(req));
    if (!doc) return res.status(404).json({ message: "Document introuvable" });

    const filepath = new URL("../" + doc.filePath, import.meta.url);

    try {
      await unlink(filepath);
    } catch (error) {
      if (error.code !== "ENOENT") {
        console.error("Erreur suppression PDF :", error);
        return res.status(500).json({ message: "Document supprimé, mais fichier non supprimé" });
      }
    }

    res.status(200).json({ message: "Document supprimé avec succès" });
  } catch (error) { next(error); }
};
