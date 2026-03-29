// Module: api/src/routes/favoriteRoutes.js

// Section: Main
/**
 * Main module entry for this file.
 */



import express from "express";
import { getFavorites, addFavorite, removeFavorite } from "../controllers/favoriteController.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();
// Los favoritos siempre están asociados al usuario autenticado.
router.use(verifyToken);
// Lista favoritos del usuario.
router.get("/", getFavorites);
// Agrega un producto a favoritos.
router.post("/", addFavorite);
// Elimina un favorito usando el id del producto.
router.delete("/:productId", removeFavorite);
export default router;





