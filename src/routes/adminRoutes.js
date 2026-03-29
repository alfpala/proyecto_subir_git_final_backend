// Module: api/src/routes/adminRoutes.js

// Section: Main
/**
 * Main module entry for this file.
 */



import express from "express";
import { verifyAdmin }     from "../middleware/auth.js";
import { validate, rules } from "../middleware/validate.js";
import {
  getDashboard,
  listUsers, getUser, createUser, updateUser, deleteUser,
  listCategories, getCategory, createCategory, updateCategory, deleteCategory,
  listProducts, getProduct, createProduct, updateProduct, deleteProduct,
  listOrders, getOrder, updateOrderStatus,
  listFavorites, deleteFavorite,
} from "../controllers/adminController.js";

const router = express.Router();
router.use(verifyAdmin); // Todas las rutas de administración requieren JWT

// Dashboard
// Expone métricas agregadas para la vista principal del panel admin.
router.get("/dashboard", getDashboard);

// Usuarios CRUD
// Devuelve la tabla paginada de usuarios.
router.get   ("/users",     listUsers);
// Devuelve el detalle de un usuario concreto.
router.get   ("/users/:id", getUser);
// Crea un usuario con validación declarativa previa.
router.post  ("/users",     validate(rules.userCreate), createUser);
// Actualiza un usuario existente con validaciones de negocio y formato.
router.put   ("/users/:id", validate(rules.userUpdate), updateUser);
// Elimina un usuario por id.
router.delete("/users/:id", deleteUser);

// Categorias CRUD
// Lista categorías para administración.
router.get   ("/categories",     listCategories);
// Recupera una categoría puntual.
router.get   ("/categories/:id", getCategory);
// Crea una categoría.
router.post  ("/categories",     validate(rules.category), createCategory);
// Actualiza una categoría.
router.put   ("/categories/:id", validate(rules.category), updateCategory);
// Elimina una categoría si no rompe restricciones de negocio.
router.delete("/categories/:id", deleteCategory);

// Productos CRUD
// Lista productos para el catálogo administrativo.
router.get   ("/products",     listProducts);
// Recupera un producto por id.
router.get   ("/products/:id", getProduct);
// Crea un producto desde administración.
router.post  ("/products",     validate(rules.product), createProduct);
// Actualiza un producto existente.
router.put   ("/products/:id", validate(rules.product), updateProduct);
// Elimina un producto.
router.delete("/products/:id", deleteProduct);

// Ordenes
// Lista órdenes con filtros opcionales.
router.get("/orders",            listOrders);
// Recupera el detalle de una orden.
router.get("/orders/:id",        getOrder);
// Cambia el estado de una orden con validación previa.
router.put("/orders/:id/status", validate(rules.updateStatus), updateOrderStatus);

// Favoritos
// Lista favoritos globales para auditoría.
router.get   ("/favorites",     listFavorites);
// Elimina un favorito por id interno.
router.delete("/favorites/:id", deleteFavorite);

export default router;





