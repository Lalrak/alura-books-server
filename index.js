import app from "./src/app.js";

const PORT = 8000;

app.get("/", (req, res) => {
  res.status(200).send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Server iniciado: http://localhost:${PORT}`);
});
