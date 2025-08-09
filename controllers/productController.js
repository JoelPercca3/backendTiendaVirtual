// controllers/productController.js
import pool from "../models/db.js";
import {
  deleteProduct
} from "../models/productModel.js";

const API_URL = process.env.BASE_URL || "http://localhost:3000";

// Función para normalizar rutas de imágenes
const normalizeImagePath = (filename) => {
  if (!filename) return null;
  // Si ya empieza con /uploads/products lo dejamos igual
  if (filename.startsWith("/uploads/products")) return filename;
  // Si es una ruta local tipo C:\Users\... tomamos solo el nombre
  const cleanName = filename.split("\\").pop().split("/").pop();
  return `/uploads/products/${cleanName}`;
};

// 🔹 Obtener productos por categoría
export const getProductsByCategoryName = async (req, res) => {
  try {
    const category = req.params.category;
    const [rows] = await pool.query(`
      SELECT p.*,
        (
          SELECT pi.image_url
          FROM product_images pi
          WHERE pi.product_id = p.id
          ORDER BY pi.id ASC
          LIMIT 1
        ) AS image_url
      FROM products p
      WHERE p.category = ?
    `, [category]);

    const products = rows.map(product => ({
      ...product,
      image_url: product.image_url
        ? `${API_URL}${normalizeImagePath(product.image_url)}`
        : `${API_URL}/uploads/products/no-image.png`
    }));

    res.json(products);
  } catch (err) {
    console.error("Error al obtener productos por categoría:", err);
    res.status(500).json({ message: "Error al obtener productos por categoría" });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const search = req.query.search?.toLowerCase() || '';
    const category = req.query.category || '';
    const searchLike = `%${search}%`;

    let query = `
      SELECT p.*, 
             (
               SELECT pi.image_url 
               FROM product_images pi 
               WHERE pi.product_id = p.id 
               ORDER BY pi.id ASC 
               LIMIT 1
             ) AS image_url
      FROM products p
    `;

    const params = [];
    const conditions = [];

    if (search) {
      conditions.push(`(LOWER(p.name) LIKE ? OR LOWER(p.description) LIKE ? OR LOWER(p.category) LIKE ?)`);
      params.push(searchLike, searchLike, searchLike);
    }

    if (category) {
      conditions.push(`p.category = ?`);
      params.push(category);
    }

    if (conditions.length > 0) {
      query += ` WHERE ` + conditions.join(' AND ');
    }

    const [rows] = await pool.query(query, params);

    const products = rows.map(product => ({
      ...product,
      image_url: product.image_url
        ? `${API_URL}${normalizeImagePath(product.image_url)}`
        : `${API_URL}/uploads/products/no-image.png`
    }));

    res.json(products);
  } catch (err) {
    console.error("Error al obtener productos:", err);
    res.status(500).json({ message: "Error al obtener productos" });
  }
};


// 🔹 Obtener producto por ID
export const getProductById = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT p.*,
             (
               SELECT pi.image_url
               FROM product_images pi
               WHERE pi.product_id = p.id
               ORDER BY pi.id ASC
               LIMIT 1
             ) AS image_url
      FROM products p
      WHERE p.id = ?
    `, [req.params.id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    const product = rows[0];
    product.image_url = product.image_url
      ? `${API_URL}${normalizeImagePath(product.image_url)}`
      : `${API_URL}/uploads/products/no-image.png`;

    res.json(product);
  } catch (err) {
    console.error("Error al obtener producto:", err);
    res.status(500).json({ message: "Error al obtener producto" });
  }
};

// 🔹 Crear producto
// 🔹 Crear producto (sin image_url en tabla products)
export const addProduct = async (req, res) => {
  const {
    name,
    description,
    price,
    old_price,
    category,
    stock,
    alt_text,
  } = req.body;
  const files = req.files;

  if (!name || !price || !stock) {
    return res.status(400).json({ message: "Faltan campos obligatorios" });
  }

  const conn = await pool.getConnection();
  await conn.beginTransaction();

  try {
    // 1️⃣ Crear producto sin image_url
    const [result] = await conn.query(
      `INSERT INTO products 
       (name, description, price, old_price, category, stock)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, description, price, old_price || null, category || null, stock]
    );

    const productId = result.insertId;

    // 2️⃣ Insertar imágenes en product_images (si hay)
    if (files?.length > 0) {
      const insertImages = files.map((file) => {
        const imageUrl = normalizeImagePath(file.filename);
        return conn.query(
          `INSERT INTO product_images (product_id, image_url, alt_text) VALUES (?, ?, ?)`,
          [productId, imageUrl, alt_text || ""]
        );
      });
      await Promise.all(insertImages);
    }

    await conn.commit();
    conn.release();
    res.status(201).json({
      message: "Producto creado con éxito",
      productId,
    });
  } catch (error) {
    await conn.rollback();
    conn.release();
    console.error(error);
    res.status(500).json({ message: "Error al crear producto" });
  }
};


// 🔹 Editar producto
export const editProduct = async (req, res) => {
  const { name, description, price, old_price, category, stock, alt_text } = req.body;
  const files = req.files;

  const conn = await pool.getConnection();
  await conn.beginTransaction();

  try {
    // 1️⃣ Actualizar datos
    await conn.query(
      `UPDATE products 
       SET name = ?, description = ?, price = ?, old_price = ?, category = ?, stock = ?
       WHERE id = ?`,
      [name, description, price, old_price, category, stock, req.params.id]
    );

    // 2️⃣ Agregar imágenes normalizadas
    if (files?.length > 0) {
      const insertImages = files.map((file) => {
        const imageUrl = normalizeImagePath(file.filename);
        return conn.query(
          `INSERT INTO product_images (product_id, image_url, alt_text) VALUES (?, ?, ?)`,
          [req.params.id, imageUrl, alt_text || ""]
        );
      });
      await Promise.all(insertImages);
    }

    await conn.commit();
    conn.release();
    res.json({ message: "Producto actualizado correctamente" });
  } catch (error) {
    await conn.rollback();
    conn.release();
    console.error(error);
    res.status(500).json({ message: "Error al actualizar producto" });
  }
};

// 🔹 Eliminar producto
export const removeProduct = async (req, res) => {
  try {
    await deleteProduct(req.params.id);
    res.json({ message: "Producto eliminado" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error al eliminar producto" });
  }
};
