import pool from './db.js';

export const getOrderItemsByOrderId = async (orderId) => {
  const [rows] = await pool.query(
    'SELECT * FROM order_items WHERE order_id = ?',
    [orderId]
  );
  return rows;
};

export const addOrderItem = async ({ order_id, product_id, quantity, price_unit }) => {
  const [result] = await pool.query(
    'INSERT INTO order_items (order_id, product_id, quantity, price_unit) VALUES (?, ?, ?, ?)',
    [order_id, product_id, quantity, price_unit]
  );
  return result.insertId;
};

export const deleteOrderItem = async (id) => {
  await pool.query('DELETE FROM order_items WHERE id = ?', [id]);
};

export const deleteItemsByOrderId = async (orderId) => {
  await pool.query('DELETE FROM order_items WHERE order_id = ?', [orderId]);
};
