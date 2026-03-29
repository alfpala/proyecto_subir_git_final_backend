// Module: api/src/controllers/adminController.js


// Admin Controller — uses service layer for all CRUD operations
import { asyncHandler } from "../middleware/errorHandler.js";
import UserService    from "../services/userService.js";
import CategoryService from "../services/categoryService.js";
import ProductService  from "../services/productService.js";
import OrderService    from "../services/orderService.js";
import FavoriteModel   from "../models/favoriteModel.js";
import UserModel       from "../models/userModel.js";
import ProductModel    from "../models/productModel.js";

// Section: Dashboard
// Reúne métricas globales para poblar el panel principal de administración.
export const getDashboard = asyncHandler(async (req, res) => {
  const [users, products, orderStats, favorites, inventory] = await Promise.all([
    UserModel.count(),
    ProductModel.count(),
    OrderService.getStats(),
    FavoriteModel.count(),
    ProductModel.totalValue(),
  ]);
  res.json({
    users,
    products,
    orders:    orderStats.total,
    revenue:   orderStats.revenue,
    favorites,
    inventory,
    ordersByStatus: orderStats.byStatus,
  });
});

// Section: Users CRUD
// Lista usuarios con soporte de filtros y paginación para tablas del panel admin.
export const listUsers = asyncHandler(async (req, res) => {
  const { search, role, page, limit } = req.query;
  res.json(await UserService.getAll({ search, role, page: parseInt(page)||1, limit: parseInt(limit)||20 }));
});

// Devuelve el detalle de un usuario concreto.
export const getUser = asyncHandler(async (req, res) => {
  res.json(await UserService.getById(req.params.id));
});

// Crea usuarios desde administración permitiendo definir rol explícitamente.
export const createUser = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;
  const user = await UserService.create({ name, email, password, role: role||"user" });
  res.status(201).json(user);
});

// Actualiza un usuario existente con los campos enviados por el formulario admin.
export const updateUser = asyncHandler(async (req, res) => {
  const user = await UserService.update(req.params.id, req.body);
  res.json(user);
});

// Elimina un usuario siempre que no sea la misma cuenta administradora autenticada.
export const deleteUser = asyncHandler(async (req, res) => {
  await UserService.delete(req.params.id, req.user.id);
  res.json({ msg: "Usuario eliminado" });
});

// Section: Categories CRUD
// Entrega el catálogo completo de categorías para mantenimiento administrativo.
export const listCategories = asyncHandler(async (req, res) => {
  res.json(await CategoryService.getAll());
});

// Devuelve una categoría por id.
export const getCategory = asyncHandler(async (req, res) => {
  res.json(await CategoryService.getById(req.params.id));
});

// Crea una nueva categoría desde el panel admin.
export const createCategory = asyncHandler(async (req, res) => {
  res.status(201).json(await CategoryService.create(req.body));
});

// Actualiza los datos de una categoría existente.
export const updateCategory = asyncHandler(async (req, res) => {
  res.json(await CategoryService.update(req.params.id, req.body));
});

// Borra una categoría si las reglas de negocio lo permiten.
export const deleteCategory = asyncHandler(async (req, res) => {
  await CategoryService.delete(req.params.id);
  res.json({ msg: "Categoría eliminada" });
});

// Section: Products CRUD
// Lista productos para administración con filtros adicionales y paginación.
export const listProducts = asyncHandler(async (req, res) => {
  const { category, search, minPrice, maxPrice, featured, page, limit } = req.query;
  res.json(await ProductService.getAll({
    category, search, minPrice, maxPrice,
    featured: featured !== undefined ? featured === "true" : undefined,
    page: parseInt(page)||1,
    limit: parseInt(limit)||20,
  }));
});

// Recupera el detalle administrativo de un producto concreto.
export const getProduct = asyncHandler(async (req, res) => {
  res.json(await ProductService.getById(req.params.id));
});

// Crea un producto desde el panel admin reutilizando la lógica de negocio común.
export const createProduct = asyncHandler(async (req, res) => {
  const { category_id, name, description, price, stock, featured, image_url } = req.body;
  res.status(201).json(await ProductService.create({
    userId: req.user.id,
    categoryId: category_id ? parseInt(category_id) : null,
    name, description,
    price: parseFloat(price),
    stock: parseInt(stock) || 0,
    featured: featured === true || featured === "true",
    imageUrl: image_url,
  }));
});

// Actualiza un producto administrativamente, incluyendo flags y stock.
export const updateProduct = asyncHandler(async (req, res) => {
  const { category_id, name, description, price, stock, featured, image_url } = req.body;
  res.json(await ProductService.update(
    req.params.id,
    { categoryId: category_id ? parseInt(category_id) : null, name, description,
      price: parseFloat(price), stock: parseInt(stock), featured: featured === true || featured === "true", imageUrl: image_url },
    req.user.id, req.user.role
  ));
});

// Elimina un producto usando las mismas reglas de permisos que el resto del sistema.
export const deleteProduct = asyncHandler(async (req, res) => {
  await ProductService.delete(req.params.id, req.user.id, req.user.role);
  res.json({ msg: "Producto eliminado" });
});

// Section: Orders
// Lista órdenes para el panel administrativo con filtros por usuario y estado.
export const listOrders = asyncHandler(async (req, res) => {
  const { userId, status, page, limit } = req.query;
  res.json(await OrderService.getAll({
    userId: userId ? parseInt(userId) : undefined,
    status,
    page: parseInt(page)||1,
    limit: parseInt(limit)||20,
  }));
});

// Obtiene una orden puntual con sus ítems.
export const getOrder = asyncHandler(async (req, res) => {
  res.json(await OrderService.getById(req.params.id));
});

// Cambia el estado de una orden desde el panel admin.
export const updateOrderStatus = asyncHandler(async (req, res) => {
  res.json(await OrderService.updateStatus(req.params.id, req.body.status));
});

// Section: Favorites
// Lista relaciones de favoritos para auditoría administrativa.
export const listFavorites = asyncHandler(async (req, res) => {
  const { userId, page, limit } = req.query;
  res.json(await FavoriteModel.findAll({
    userId: userId ? parseInt(userId) : undefined,
    page: parseInt(page)||1,
    limit: parseInt(limit)||20,
  }));
});

// Elimina un favorito por su id interno desde el panel admin.
export const deleteFavorite = asyncHandler(async (req, res) => {
  await FavoriteModel.removeById(req.params.id);
  res.json({ msg: "Favorito eliminado" });
});


/** * Main module entry for this file. */



