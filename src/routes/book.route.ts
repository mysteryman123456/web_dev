import express from "express";
import { BookController } from "../controllers/book.controller.ts";

const router = express.Router();

router.get("/book", BookController.getBooks);
router.get("/:id", BookController.getBookById);
router.post("/book", BookController.createBook);

export default router;
