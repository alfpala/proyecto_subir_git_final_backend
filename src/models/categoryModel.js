// Module: api/src/models/categoryModel.js

// Section: Main
/**
 * Main module entry for this file.
 */



// Categoria Model — DB capa de abstracción de consultas
import pool from "../config/db.js";

const CategoryModel = {
  // Lista categorías junto con la cantidad de productos asociados a cada una.
  findAll: async () => {
    const r = await pool.query(`
      SELECT c.*, COUNT(p.id)::int AS product_count
      FROM categories c
      LEFT JOIN products p ON p.category_id = c.id
      GROUP BY c.id ORDER BY c.name
    `);
    return r.rows;
  },

  // Busca una categoría por clave primaria.
  findById: async (id) => {
    const r = await pool.query("SELECT * FROM categories WHERE id=$1", [id]);
    return r.rows[0] || null;
  },

  // Permite validar unicidad ignorando diferencias de mayúsculas y minúsculas.
  findByName: async (name) => {
    const r = await pool.query("SELECT * FROM categories WHERE LOWER(name)=LOWER($1)", [name]);
    return r.rows[0] || null;
  },

  // Inserta una nueva categoría.
  create: async ({ name, description }) => {
    const r = await pool.query(
      "INSERT INTO categories(name,description) VALUES($1,$2) RETURNING *",
      [name, description || null]
    );
    return r.rows[0];
  },

  // Actualiza nombre y descripción de la categoría.
  update: async (id, { name, description }) => {
    const r = await pool.query(
      "UPDATE categories SET name=$1,description=$2 WHERE id=$3 RETURNING *",
      [name, description || null, id]
    );
    return r.rows[0] || null;
  },

  // Elimina una categoría por id.
  delete: async (id) => {
    await pool.query("DELETE FROM categories WHERE id=$1", [id]);
  },

  // Devuelve el total global de categorías.
  count: async () => {
    const r = await pool.query("SELECT COUNT(*) FROM categories");
    return parseInt(r.rows[0].count);
  },
};

export default CategoryModel;





