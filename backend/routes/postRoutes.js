import express from "express";
import {createBook, getBooks, getBookById, updateBook, deleteBook} from "../controllers/postController.js";
import { protect } from "../middlewares/authMiddleware.js";
const router = express.Router();
router.post("/createbook", protect, createBook);
router.get("/getbooks", getBooks);
router.get("/:id", getBookById);
router.put("/:id", protect, updateBook);
router.delete("/:id", protect, deleteBook);

export default router;
