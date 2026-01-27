import Favorito from "../services/favoritos.service.js";

class FavoritoController {
  constructor() {}
  get(req, res) {
    try {
      const favoritos = Favorito.getAll();
      res.status(200).json(favoritos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  getById(req, res) {
    try {
      const { id } = req.params;

      if (id && Number(id)) {
        const aFavorito = Favorito.getById(id);

        if (!aFavorito)
          res.status(404).json({ message: "Favorito não encontrado" });

        res.status(200).json(aFavorito);
      } else {
        res.status(422).json({ error: "Id inválido" });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  insert(req, res) {
    try {
      const id = req.params.id;

      if (id && Number(id)) {
        Favorito.insert(id);
        res.status(201).json("Livro adicionado com sucesso");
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
        Favorito.remove(id);
        res.status(204).send("Excluido com sucesso");
      } else {
        res.status(422).json({ error: "Id inválido" });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

export default new FavoritoController();
