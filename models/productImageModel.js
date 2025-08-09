// models/productImageModel.js
import pool from './db.js';

export const createProductImage = async ({ product_id, image_url, alt_text }) => {
  const [result] = await pool.query(
    'INSERT INTO product_images (product_id, image_url, alt_text) VALUES (?, ?, ?)',
    [product_id, image_url, alt_text]
  );
  return result;
};

export const getImagesByProductId = async (productId) => {
  const [rows] = await pool.query(
    'SELECT * FROM product_images WHERE product_id = ?',
    [productId]
  );
  return rows;
};

export const deleteImageById = async (id) => {
  const [result] = await pool.query(
    'DELETE FROM product_images WHERE id = ?',
    [id]
  );
  return result;
};
