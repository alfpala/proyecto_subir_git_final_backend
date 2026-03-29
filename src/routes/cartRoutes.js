// Module: api/src/routes/cartRoutes.js

// Section: Main
/**
 * Main module entry for this file.
 */



import express from "express";
import { getCart, addToCart, updateCartItem, removeCartItem, clearCart } from "../controllers/cartController.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();
// Todas las operaciones del carrito se ejecutan sobre el usuario autenticado.
router.use(verifyToken);
// Devuelve el carrito actual.
router.get("/", getCart);
// Agrega un producto al carrito.
router.post("/", addToCart);
// Modifica la cantidad de un item existente.
router.put("/:id", updateCartItem);
// Vacía el carrito completo.
router.delete("/clear", clearCart);
// Elimina un item específico del carrito.
router.delete("/:id", removeCartItem);
export default router;





