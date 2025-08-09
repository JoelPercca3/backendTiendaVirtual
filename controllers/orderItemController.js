import {
  getOrderItemsByOrderId,
  addOrderItem,
  deleteOrderItem,
  deleteItemsByOrderId,
} from '../models/orderItemModel.js';

export const getItemsByOrder = async (req, res) => {
  try {
    const items = await getOrderItemsByOrderId(req.params.orderId);
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener los productos del pedido' });
  }
};

export const createItem = async (req, res) => {
  try {
    const id = await addOrderItem(req.body);
    res.status(201).json({ message: 'Producto agregado al pedido', id });
  } catch (err) {
    res.status(500).json({ message: 'Error al agregar el producto al pedido' });
  }
};

export const removeItem = async (req, res) => {
  try {
    await deleteOrderItem(req.params.id);
    res.json({ message: 'Item eliminado' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar item' });
  }
};

export const removeAllItems = async (req, res) => {
  try {
    await deleteItemsByOrderId(req.params.orderId);
    res.json({ message: 'Todos los items del pedido eliminados' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar items del pedido' });
  }
};
