// models/productModel.js
import pool from "./db.js";

export const addToCart = async ({ user_id, product_id, quantity }) => {
  const [existing] = await pool.execute(
    'SELECT id FROM cart WHERE user_id = ? AND product_id = ?',
    [user_id, product_id]
  );

  if (existing.length > 0) {
    await pool.execute(
      'UPDATE cart SET quantity = quantity + ? WHERE user_id = ? AND product_id = ?',
      [quantity, user_id, product_id]
    );
    return existing[0].id;
  }

  const [result] = await pool.execute(
    'INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)',
    [user_id, product_id, quantity]
  );
  return result.insertId;
};


// 🔹 Obtener todos los productos (con filtro opcional)
export const getAllProducts = async (search = "", category = "") => {
  let query = "SELECT * FROM products WHERE 1";
  const params = [];

  if (search) {
    query += " AND name LIKE ?";
    params.push(`%${search}%`);
  }

  if (category) {
    query += " AND category = ?";
    params.push(category);
  }

  const [rows] = await pool.execute(query, params);
  return rows;
};

// 🔹 Obtener producto por ID
export const getProductById = async (id) => {
  const [rows] = await pool.execute(
    "SELECT * FROM products WHERE id = ?",
    [id]
  );
  return rows[0];
};

// 🔹 Crear producto
export const createProduct = async (productData) => {
  const { name, description, price, old_price, category, stock, image_url } =
    productData;

  const [result] = await pool.execute(
    `INSERT INTO products (name, description, price, old_price, category, stock, image_url)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [name, description, price, old_price, category, stock, image_url]
  );
  return result.insertId;
};

// 🔹 Actualizar producto
export const updateProduct = async (id, productData) => {
  const { name, description, price, old_price, category, stock, image_url } =
    productData;

  const safe = (val) => (val === undefined ? null : val);

  const [result] = await pool.execute(
    `UPDATE products
     SET name = ?, description = ?, price = ?, old_price = ?, category = ?, stock = ?, image_url = ?
     WHERE id = ?`,
    [
      safe(name),
      safe(description),
      safe(price),
      safe(old_price),
      safe(category),
      safe(stock),
      safe(image_url),
      id,
    ]
  );

  return result;
};

// 🔹 Eliminar producto
export const deleteProduct = async (id) => {
  await pool.execute("DELETE FROM products WHERE id = ?", [id]);
};
