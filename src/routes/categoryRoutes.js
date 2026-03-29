// Module: api/src/routes/categoryRoutes.js

// Section: Main
/**
 * Main module entry for this file.
 */



import express from "express";
import { validate, rules } from "../middleware/validate.js";
import { verifyToken }     from "../middleware/auth.js";
import { asyncHandler }    from "../middleware/errorHandler.js";
import CategoryService     from "../services/categoryService.js";

const router = express.Router();

// Lista categorías públicas disponibles.
router.get("/",    asyncHandler(async (req, res) => res.json(await CategoryService.getAll())));
// Recupera una categoría concreta por id.
router.get("/:id", asyncHandler(async (req, res) => res.json(await CategoryService.getById(req.params.id))));
// Crea una categoría cuando el usuario ya está autenticado.
router.post("/", verifyToken, validate(rules.category), asyncHandler(async (req, res) => {
  res.status(201).json(await CategoryService.create(req.body));
}));

export default router;





