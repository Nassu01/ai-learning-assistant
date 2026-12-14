
import express from "express";
import mongoose from "mongoose";
import { uploaddocument, getdocuments, getdocumentbyid, getdocumentfile, updatedocument, deletedocument } from "../controllers/documentController.js";
import protect from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// protection
router.use(protect);

// validation id
router.param("id", (req, res, next, id) => {
  if (!mongoose.isObjectIdOrHexString(id)) return res.status(400).json({ message: "Identifiant invalide" });
  next();
});

// create
router.post("/", (req, res, next) => {
  upload.single("file")(req, res, (error) => {
    if (error) return res.status(error.code === "LIMIT_FILE_SIZE" ? 413 : 400).json({ message: "Fichier invalide ou trop volumineux" });
    next();
  });
}, uploaddocument);

// read
router.get("/", getdocuments);
router.get("/:id", getdocumentbyid);
router.get("/:id/file", getdocumentfile);

// update
router.patch("/:id", updatedocument);

// delete
router.delete("/:id", deletedocument);

export default router;
