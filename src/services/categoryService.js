// Module: api/src/services/categoryService.js

// Section: Main
/**
 * Main module entry for this file.
 */



// Categorias Service — Capa de lógica de negocio
import CategoryModel from "../models/categoryModel.js";
import ProductModel from "../models/productModel.js";

const CategoryService = {
  // Retorna todas las categorías con su conteo de productos asociados.
  getAll: () => CategoryModel.findAll(),

  // Busca una categoría por id y responde 404 si no existe.
  getById: async (id) => {
    const cat = await CategoryModel.findById(id);
    if (!cat) throw Object.assign(new Error("Categoría no encontrada"), { status: 404 });
    return cat;
  },

  // Evita nombres duplicados antes de insertar una nueva categoría.
  create: async ({ name, description }) => {
    const existing = await CategoryModel.findByName(name);
    if (existing) throw Object.assign(new Error("Ya existe una categoría con ese nombre"), { status: 409 });
    return CategoryModel.create({ name: name.trim(), description });
  },

  // Actualiza la categoría solo si existe y si el nuevo nombre no colisiona con otra categoría.
  update: async (id, { name, description }) => {
    const cat = await CategoryModel.findById(id);
    if (!cat) throw Object.assign(new Error("Categoría no encontrada"), { status: 404 });

    if (name && name.toLowerCase() !== cat.name.toLowerCase()) {
      const existing = await CategoryModel.findByName(name);
      if (existing) throw Object.assign(new Error("Ya existe una categoría con ese nombre"), { status: 409 });
    }
    return CategoryModel.update(id, { name: name.trim(), description });
  },

  // Impide borrar categorías que aún tienen productos relacionados.
  delete: async (id) => {
    const cat = await CategoryModel.findById(id);
    if (!cat) throw Object.assign(new Error("Categoría no encontrada"), { status: 404 });

    // Verificar productos asociados
    const { total } = await ProductModel.findAll({ category: id, limit: 1 });
    if (total > 0)
      throw Object.assign(
        new Error(`No se puede eliminar: la categoría tiene ${total} producto(s) asociado(s). Reasígnalos primero.`),
        { status: 400 }
      );

    await CategoryModel.delete(id);
  },
};

export default CategoryService;





