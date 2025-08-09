import {
  getCartByUserId,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCartByUserId,
} from '../models/cartModel.js';
import pool from '../models/db.js';

export const getCart = async (req, res) => {
  try {
    const user_id = req.user.id;
    const cart = await getCartByUserId(user_id);
    res.json(cart);
  } catch (err) {
    console.error('Error al obtener el carrito:', err);
    res.status(500).json({ message: 'Error al obtener el carrito' });
  }
};
export const addItem = async (req, res) => {
  try {
    const user_id = req.user?.id;
    const productId = req.body.productId || req.body.product_id;
    const quantity = parseInt(req.body.quantity);

    

    // 🔍 Validaciones detalladas
    if (!user_id) {
      return res.status(401).json({ message: "Usuario no autenticado o token inválido" });
    }

    if (!productId) {
      return res.status(400).json({ message: "Falta productId o product_id en la petición" });
    }

    if (isNaN(quantity) || quantity <= 0) {
      return res.status(400).json({ message: "Cantidad inválida, debe ser mayor a 0" });
    }

    // 🔍 Verificar que el producto existe
    const [product] = await pool.execute("SELECT id FROM products WHERE id = ?", [productId]);
    if (product.length === 0) {
      return res.status(404).json({ message: "Producto no encontrado en la base de datos" });
    }

    // 🔄 Agregar o actualizar cantidad en carrito
    const id = await addToCart({ user_id, product_id: productId, quantity });

    res.status(201).json({ message: "Producto agregado al carrito", id });

  } catch (err) {
    console.error("💥 Error al agregar al carrito:", err);
    res.status(500).json({ message: "Error interno al agregar al carrito", error: err.message });
  }
};




export const updateItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    await updateCartItem(req.params.id, quantity);
    res.json({ message: 'Cantidad actualizada' });
  } catch (err) {
    res.status(500).json({ message: 'Error al actualizar el carrito' });
  }
};

export const deleteItem = async (req, res) => {
  try {
    await removeCartItem(req.params.id);
    res.json({ message: 'Item eliminado del carrito' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar el item' });
  }
};

export const clearCart = async (req, res) => {
  try {
    await clearCartByUserId(req.params.userId);
    res.json({ message: 'Carrito limpiado' });
  } catch (err) {
    res.status(500).json({ message: 'Error al limpiar el carrito' });
  }
};

export const changeItemQuantity = async (req, res) => {
  try {
    const user_id = req.user.id;
    const product_id = req.params.id;
    const { change } = req.body;

    // Obtener el item actual
    const [rows] = await pool.execute(
      'SELECT id, quantity FROM cart WHERE user_id = ? AND product_id = ?',
      [user_id, product_id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Producto no encontrado en el carrito' });
    }

    const cartItem = rows[0];
    const newQuantity = cartItem.quantity + change;

    if (newQuantity < 1) {
      return res.status(400).json({ message: 'La cantidad no puede ser menor a 1' });
    }

    await pool.execute('UPDATE cart SET quantity = ? WHERE id = ?', [
      newQuantity,
      cartItem.id,
    ]);

    res.json({ message: 'Cantidad actualizada', newQuantity });
  } catch (err) {
    console.error('Error al cambiar la cantidad del producto:', err);
    res.status(500).json({ message: 'Error del servidor' });
  }
};
