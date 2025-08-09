import pool from './db.js';

export const getReviewsByProduct = async (product_id) => {
  const [rows] = await pool.query(
    `SELECT r.*, u.name AS user_name
     FROM reviews r
     JOIN users u ON r.user_id = u.id
     WHERE r.product_id = ?
     ORDER BY r.created_at DESC`,
    [product_id]
  );
  return rows;
};

export const addReview = async ({ product_id, user_id, rating, comment }) => {
  const [result] = await pool.query(
    'INSERT INTO reviews (product_id, user_id, rating, comment) VALUES (?, ?, ?, ?)',
    [product_id, user_id, rating, comment]
  );
  return result.insertId;
};
