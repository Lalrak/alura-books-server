import fs from "fs";

const caminhoFavoritos = "favoritos.json";
const caminhoLivros = "livros.json";

class FavoritosService {
  constructor() {}
  getAll() {
    return JSON.parse(fs.readFileSync(caminhoFavoritos));
  }

  getById(id) {
    const livros = JSON.parse(fs.readFileSync(caminhoFavoritos));
    const livro = livros.filter((livro) => livro.id === id)[0];
    return livro;
  }

  insert(id) {
    const livros = JSON.parse(fs.readFileSync(caminhoLivros));
    const favoritos = JSON.parse(fs.readFileSync(caminhoFavoritos));

    const livroInserido = livros.find((livro) => livro.id === id);

    const novaLista = [...favoritos, livroInserido];
    fs.writeFileSync(caminhoFavoritos, JSON.stringify(novaLista));
  }

  remove(id) {
    const livros = JSON.parse(fs.readFileSync(caminhoFavoritos));
    const livrosFiltrados = livros.filter((livro) => livro.id !== id);
    fs.writeFileSync(caminhoFavoritos, JSON.stringify(livrosFiltrados));
  }
}

export default new FavoritosService();
