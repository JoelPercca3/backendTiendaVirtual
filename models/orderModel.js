import pool from './db.js';

export const getAllOrders = async () => {
  const [rows] = await pool.query('SELECT * FROM orders');
  return rows;
};

export const getOrdersByUserId = async (userId) => {
  const [rows] = await pool.query('SELECT * FROM orders WHERE user_id = ?', [userId]);
  return rows;
};

export const createOrder = async (order) => {
  const { user_id, total, status } = order;
  const [result] = await pool.query(
    'INSERT INTO orders (user_id, total, status) VALUES (?, ?, ?)',
    [user_id, total, status || 'pendiente']
  );
  return result.insertId;
};

export const updateOrderStatus = async (id, status) => {
  await pool.query('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
};

export const deleteOrder = async (id) => {
  await pool.query('DELETE FROM orders WHERE id = ?', [id]);
};
