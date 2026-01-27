import { Router } from "express";
import Controller from "../controllers/favoritos.controller.js";
const router = Router();

router.get("/favoritos", Controller.get);

router.get("/favoritos/:id", Controller.getById);

router.post("/favoritos/:id", Controller.insert);

router.delete("/favoritos/:id", Controller.remove);

export default router;
