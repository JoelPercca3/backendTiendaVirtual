import {
  getAllOrders,
  getOrdersByUserId,
  createOrder,
  updateOrderStatus,
  deleteOrder,
} from '../models/orderModel.js';

import {
  getCartByUserId,
  clearCartByUserId
} from '../models/cartModel.js';

import { addOrderItem } from '../models/orderItemModel.js';


export const getOrders = async (req, res) => {
  try {
    const orders = await getAllOrders();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener los pedidos' });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const orders = await getOrdersByUserId(req.params.userId);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener pedidos del usuario' });
  }
};

export const addOrder = async (req, res) => {
  try {
    const id = await createOrder(req.body);
    res.status(201).json({ message: 'Pedido creado', id });
  } catch (err) {
    res.status(500).json({ message: 'Error al crear el pedido' });
  }
};

export const updateOrder = async (req, res) => {
  try {
    const { status } = req.body;
    await updateOrderStatus(req.params.id, status);
    res.json({ message: 'Estado del pedido actualizado' });
  } catch (err) {
    res.status(500).json({ message: 'Error al actualizar el estado' });
  }
};

export const removeOrder = async (req, res) => {
  try {
    await deleteOrder(req.params.id);
    res.json({ message: 'Pedido eliminado' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar el pedido' });
  }
};


export const checkout = async (req, res) => {
  try {
    const { user_id } = req.body;

    // 1. Obtener carrito del usuario
    const cartItems = await getCartByUserId(user_id);
    if (!cartItems.length) {
      return res.status(400).json({ message: 'El carrito está vacío' });
    }

    // 2. Calcular total
    let total = 0;
    cartItems.forEach(item => {
      total += item.quantity * 1; // Aquí puedes sumar el precio desde la tabla de productos si lo necesitas
    });

    // 3. Crear pedido
    const orderId = await createOrder({
      user_id,
      total,
      status: 'pendiente',
    });

    // 4. Insertar cada item del carrito como order_item
    for (const item of cartItems) {
      await addOrderItem({
        order_id: orderId,
        product_id: item.product_id,
        quantity: item.quantity,
        price_unit: 1 // ⚠️ Aquí puedes consultar el precio real desde productos si deseas precisión
      });
    }

    // 5. Limpiar carrito
    await clearCartByUserId(user_id);

    res.status(201).json({ message: 'Pedido creado exitosamente', orderId });
  } catch (err) {
    console.error('Error en checkout:', err);
    res.status(500).json({ message: 'Error al procesar el pedido' });
  }
};