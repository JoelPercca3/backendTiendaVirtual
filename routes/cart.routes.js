import express from 'express';
import {
  getCart,
  addItem,
  updateItem,
  deleteItem,
  clearCart, changeItemQuantity
} from '../controllers/cartController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

// ✅ Obtener el carrito del usuario autenticado
router.get('/', verifyToken, getCart);

// ✅ Agregar producto al carrito
router.post('/', verifyToken, addItem);

// ✅ Actualizar cantidad de un ítem
router.put('/:id', verifyToken, updateItem);

// ✅ Eliminar un ítem del carrito
router.delete('/:id', verifyToken, deleteItem);

// ✅ Vaciar carrito de un usuario autenticado
router.delete('/clear', verifyToken, clearCart); // Cambiado de /user/:userId

router.put('/:id/quantity', verifyToken, changeItemQuantity);


export default router;
