// routes/productImage.routes.js
import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import {
  getImagesByProductIdController,
  uploadProductImageController,
  deleteProductImageController
} from '../controllers/productImageController.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = Router();

// Configuración Multer
const storage = multer.diskStorage({
  destination: path.join(__dirname, '../uploads/products'),
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Rutas
router.get('/:productId', getImagesByProductIdController);
router.post('/', upload.array('images', 10), uploadProductImageController);
router.delete('/:id', deleteProductImageController);

export default router;
