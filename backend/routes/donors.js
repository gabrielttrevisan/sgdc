import express from "express";
import CadastroController from "../controllers/cadastroController.js";

const router = express.Router();

// LISTAR /api/donors
router.get("/", CadastroController.listarTodos);
router.get("/:id", CadastroController.listarPorId);

// CADASTRAR /api/donors 
router.post("/", CadastroController.criar);

// EDITAR /api/donors/:id
router.put("/:id", CadastroController.atualizar);

// EXCLUIR /api/donors/:id
router.delete("/:id", CadastroController.excluir);

export default router;