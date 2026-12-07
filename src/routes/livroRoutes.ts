import { Router } from "express";
import * as livroController from "../controllers/livroController";

const router = Router();

router.get("/", livroController.recuperarTodos);
router.get("/:id", livroController.recuperarPorId);
router.post("/", livroController.cadastrar);
router.put("/:id", livroController.atualizarPorId);
router.delete("/:id", livroController.removerPorId);

export default router;
