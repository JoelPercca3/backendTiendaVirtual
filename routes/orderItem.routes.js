import express from 'express';
import {
  getItemsByOrder,
  createItem,
  removeItem,
  removeAllItems,
} from '../controllers/orderItemController.js';

const router = express.Router();

router.get('/:orderId', getItemsByOrder);        // ver items de un pedido
router.post('/', createItem);                    // agregar item
router.delete('/:id', removeItem);               // eliminar un item
router.delete('/order/:orderId', removeAllItems); // eliminar todos los items de un pedido

export default router;
