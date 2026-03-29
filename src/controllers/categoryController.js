// Module: api/src/controllers/categoryController.js

// Section: Main
/**
 * Main module entry for this file.
 */



import pool from "../config/db.js";
import { asyncHandler } from "../middleware/errorHandler.js";

// Lista categorías ordenadas alfabéticamente para selectores y vistas públicas.
export const listCategories = asyncHandler(async (req, res) => {
  const result = await pool.query("SELECT * FROM categories ORDER BY name");
  res.json(result.rows);
});

// Inserta una nueva categoría cuando el cuerpo incluye al menos un nombre válido.
export const createCategory = asyncHandler(async (req, res) => {
  const { name, description } = req.body;
  if (!name) return res.status(400).json({ msg: "Nombre requerido" });
  const result = await pool.query(
    "INSERT INTO categories(name,description) VALUES($1,$2) RETURNING *",
    [name, description || null]
  );
  res.status(201).json(result.rows[0]);
});





