import bodyParser from "body-parser";
import express, { type Application } from "express";
import bookRoutes from "./routes/book.route.ts";

const app: Application = express();

const PORT: number = 8000;

app.use(bodyParser.json());

const routes = [{ books: bookRoutes }];

routes.forEach((route) => {
  Object.entries(route).forEach(([a, b]) => {
    app.use(`/api/${a}`, b);
  });
});

app.listen(PORT, () => {
  console.log("Running on port " + PORT);
});
