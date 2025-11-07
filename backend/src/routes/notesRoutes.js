import express from "express";
import {
    getALLNotes,
    getNoteById,
    createNotes,
    updateNotes,
    deleteNotes
} from "../controllers/notesController.js"

const router = express.Router();

router
.get("/", getALLNotes)
.get("/:id", getNoteById)
.post("/", createNotes)
.put("/:id", updateNotes)
.delete("/:id",deleteNotes);

//.put("/:hello", updateNotes)

export default router;