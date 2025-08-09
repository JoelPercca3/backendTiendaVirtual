import pool from './db.js';

export const getCartByUserId = async (user_id) => {
  const [rows] = await pool.execute(
    `SELECT c.id, c.quantity, p.id as product_id, p.name, p.price, p.category
     FROM cart c
     JOIN products p ON c.product_id = p.id
     WHERE c.user_id = ?`,
    [user_id]
  );
  return rows;
};


export const addToCart = async ({ user_id, product_id, quantity }) => {
  const [result] = await pool.execute(
    'INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)',
    [user_id, product_id, quantity]
  );
  return result.insertId;
};

export const updateCartItem = async (id, quantity) => {
  await pool.query('UPDATE cart SET quantity = ? WHERE id = ?', [quantity, id]);
};

export const removeCartItem = async (id) => {
  await pool.query('DELETE FROM cart WHERE id = ?', [id]);
};

export const clearCartByUserId = async (userId) => {
  await pool.query('DELETE FROM cart WHERE user_id = ?', [userId]);
};
