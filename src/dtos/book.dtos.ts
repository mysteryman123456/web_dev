import z from "zod";
import { Bookschema } from "../types/books.type.ts";

export const CreateBookDTO = Bookschema.pick({ id: true, title: true });
export type CreateBookDTO = z.infer<typeof CreateBookDTO>;
