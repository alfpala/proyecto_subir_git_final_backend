// Module: api/src/models/favoriteModel.js

// Section: Main
/**
 * Main module entry for this file.
 */



// Favoritos Model — DB capa de abstracción de consultas
import pool from "../config/db.js";

const FavoriteModel = {
  // Lista favoritos con joins a usuario y producto, útil para frontend y panel admin.
  findAll: async ({ userId, page = 1, limit = 20 } = {}) => {
    const params = userId ? [userId] : [];
    const where  = userId ? "WHERE f.user_id=$1" : "";
    params.push(limit); params.push((page - 1) * limit);

    const [rows, count] = await Promise.all([
      pool.query(
        `SELECT f.id, f.created_at,
                u.id AS user_id, u.name AS user_name, u.email AS user_email,
                p.id AS product_id, p.name AS product_name,
                p.price, p.image_url, p.featured
         FROM favorites f
         JOIN users u ON u.id=f.user_id
         JOIN products p ON p.id=f.product_id
         ${where}
         ORDER BY f.created_at DESC
         LIMIT $${params.length - 1} OFFSET $${params.length}`,
        params
      ),
      pool.query(`SELECT COUNT(*) FROM favorites f ${where}`, userId ? [userId] : []),
    ]);
    return { favorites: rows.rows, total: parseInt(count.rows[0].count) };
  },

  // Inserta un favorito y no falla si la relación ya existía.
  add: async (userId, productId) => {
    const r = await pool.query(
      "INSERT INTO favorites(user_id,product_id) VALUES($1,$2) ON CONFLICT DO NOTHING RETURNING *",
      [userId, productId]
    );
    return r.rows[0] || null;
  },

  // Elimina la relación favorito por usuario y producto.
  remove: async (userId, productId) => {
    await pool.query("DELETE FROM favorites WHERE user_id=$1 AND product_id=$2", [userId, productId]);
  },

  // Elimina un favorito usando su id interno, usado por administración.
  removeById: async (id) => {
    await pool.query("DELETE FROM favorites WHERE id=$1", [id]);
  },

  // Cuenta todas las relaciones de favoritos registradas.
  count: async () => {
    const r = await pool.query("SELECT COUNT(*) FROM favorites");
    return parseInt(r.rows[0].count);
  },
};

export default FavoriteModel;





