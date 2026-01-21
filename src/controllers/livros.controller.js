import Livro from "../services/livros.service.js";

class LivroController {
  constructor() {}
  get(req, res) {
    try {
      const livros = Livro.getAll();
      res.status(200).json(livros);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  getById(req, res) {
    try {
      const { id } = req.params;

      if (id && Number(id)) {
        const aLivro = Livro.getById(id);

        if (!aLivro) res.status(404).json({ message: "Livro não encontrado" });

        res.status(200).json(aLivro);
      } else {
        res.status(422).json({ error: "Id inválido" });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  insert(req, res) {
    try {
      const nLivro = req.body;

      if (req.body.nome) {
        Livro.insert(nLivro);

        res.status(201).json(nLivro);
      } else {
        res.status(422).json({ error: "O campo nome é obrigatório" });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  update(req, res) {
    try {
      const { id } = req.params;

      if (id && Number(id)) {
        const body = req.body;
        Livro.update(body, id);

        res.status(201).send("criado com sucesso");
      } else {
        res.status(422).json({ error: "Id inválido" });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  remove(req, res) {
    try {
      const { id } = req.params;

      if (id && Number(id)) {
        Livro.remove(id);
        res.status(204).send("Excluido com sucesso");
      } else {
        res.status(422).json({ error: "Id inválido" });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new LivroController();
