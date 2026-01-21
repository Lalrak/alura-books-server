import express from "express";
import rotaLivro from "./routes/livros.routes.js";

const app = express();
app.use(express.json());

app.use("/api", rotaLivro);

export default app;
