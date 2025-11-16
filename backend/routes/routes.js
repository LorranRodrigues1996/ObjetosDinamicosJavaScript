import express from "express";
import { insereUsuario } from "../controllers/produtoController.js";

const router = express.Router();

router.post("/insereusuario", insereUsuario);

export default router;