import fs from "fs";

const caminho = "livros.json";

class LivroService {
  constructor() {}
  getAll() {
    return JSON.parse(fs.readFileSync(caminho));
  }

  getById(id) {
    const livros = JSON.parse(fs.readFileSync(caminho));
    const livro = livros.filter((livro) => livro.id === id)[0];
    return livro;
  }

  insert(livro) {
    const livros = JSON.parse(fs.readFileSync(caminho));
    const novaLista = [...livros, livro];
    fs.writeFileSync(caminho, JSON.stringify(novaLista));
  }

  update(modificacoes, id) {
    let livrosAtuais = JSON.parse(fs.readFileSync(caminho));
    const indice = livrosAtuais.findIndex((livro) => livro.id === id);

    const conteudoAuterado = { ...livrosAtuais[indice], ...modificacoes };
    livrosAtuais[indice] = conteudoAuterado;
    fs.writeFileSync(caminho, JSON.stringify(livrosAtuais));
  }

  remove(id) {
    const livros = JSON.parse(fs.readFileSync(caminho));
    const livrosFiltrados = livros.filter((livro) => livro.id !== id);
    fs.writeFileSync(caminho, JSON.stringify(livrosFiltrados));
  }
}

export default new LivroService();
