import { CreateBookDTO } from "../dtos/book.dtos.ts";
import { BookRepository } from "../repository/book.repository.ts";
import type { Book } from "../types/books.type.ts";

export const BookService = {
  getAllBooks: (): Book[] => {
    return BookRepository.getAllBooks();
  },
  getBookById: (id: string) => {
    return BookRepository.getBookById(id);
  },
  createBook: (book: CreateBookDTO): Book => {
    return BookRepository.createBook(book);
  },
};
