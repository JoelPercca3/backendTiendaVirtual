import express from 'express';
import {
  getOrders,
  getUserOrders,
  addOrder,
  updateOrder,
  removeOrder,
} from '../controllers/orderController.js';
import { checkout } from '../controllers/orderController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', verifyToken, getOrders); // todos los pedidos (admin)
router.get('/user/:userId', verifyToken, getUserOrders); // pedidos de un usuario
router.post('/', verifyToken, addOrder); // crear pedido
router.put('/:id', verifyToken, updateOrder); // actualizar estado
router.delete('/:id', verifyToken, removeOrder); // eliminar
router.post('/checkout', verifyToken, checkout); // Nueva ruta para finalizar compra

export default router;
