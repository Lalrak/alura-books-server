import express from "express";
import rotaLivro from "./routes/livros.routes.js";
import rotaFavorito from "./routes/favoritos.routes.js";
import cors from "cors";

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "*",
  }),
);

app.use("/api", rotaLivro, rotaFavorito);

export default app;
