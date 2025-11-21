// database query here

import type { Book } from "../types/books.type.ts";

export const books = [
  { title: "Lord of rings", id: "212" },
  { title: "Lord of rings", id: "3212" },
  { title: "Lord of rings", id: "1212" },
];

export type IBookRepository = {
  getAllBooks(): Book[];
  getBookById(id: string): Book | undefined;
  createBook(book: Book): Book;
};

export const BookRepository: IBookRepository = {
  createBook(book) {
    books.push(book);
    return book;
  },
  getAllBooks() {
    return books;
  },
  getBookById(id) {
    const data = books.filter((book) => book.id === id);
    return data[0];
  },
};
