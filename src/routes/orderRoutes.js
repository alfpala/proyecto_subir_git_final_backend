// Module: api/src/routes/orderRoutes.js

// Section: Main
/**
 * Main module entry for this file.
 */



import express from "express";
import { getOrders, createOrder, updateOrderStatus } from "../controllers/orderController.js";
import { verifyToken, verifyAdmin } from "../middleware/auth.js";

const router = express.Router();
// Lista las órdenes del usuario autenticado.
router.get("/", verifyToken, getOrders);
// Ejecuta el checkout del carrito actual.
router.post("/", verifyToken, createOrder);
// Permite a un administrador cambiar el estado de la orden.
router.put("/:id/status", verifyAdmin, updateOrderStatus);
export default router;





