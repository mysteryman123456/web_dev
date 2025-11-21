import { type Response, type Request } from "express";
import { Bookschema } from "../types/books.type.ts";
import { BookService } from "../services/book.service.ts";

export const BookController = {
  getBooks: (req: Request, res: Response) => {
    const books = BookService.getAllBooks();
    return res.json({ data: books });
  },
  getBookById: (req: Request, res: Response) => {
    const id = req.params.id as string;
    if (!id) return res.json({ error: "No id provided" });
    const data = BookService.getBookById(id);
    return res.json({ data });
  },
  createBook: (req: Request, res: Response) => {
    const data = req.body;
    if (!Bookschema.safeParse(data).success)
      return res.json({ error: "Invalid data" });
    BookService.createBook(data);
    return res.json({
      message: "Book created",
      data: data,
    });
  },
};
