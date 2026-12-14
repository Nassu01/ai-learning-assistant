import mongoose from "mongoose";

const documentschema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  filePath: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
});

const document = mongoose.model("Document", documentschema);

export default document;