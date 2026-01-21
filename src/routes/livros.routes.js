import { Router } from "express";
import Controller from "../controllers/livros.controller.js";
const router = Router();

router.get("/livros", Controller.get);

router.get("/livros/:id", Controller.getById);

router.post("/livros", Controller.insert);

router.patch("/livros/:id", Controller.update);

router.delete("/livros/:id", Controller.remove);

export default router;
