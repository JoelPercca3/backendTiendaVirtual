import express from 'express';
import {
  getUserProfile,
  updateUser,
  uploadAvatar,
} from '../controllers/userController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

import { getAllUsers, deleteUser } from '../controllers/userController.js';
import { verifyAdmin } from '../middlewares/authMiddleware.js';


const router = express.Router();

// Asegúrate de que la carpeta uploads exista
const uploadPath = 'uploads/';
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);
}

// Configuración de Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  }
});

const upload = multer({ storage });

// Rutas protegidas
router.get('/profile', verifyToken, getUserProfile);
router.put('/profile', verifyToken, updateUser);
router.put('/profile/avatar', verifyToken, upload.single('avatar'), uploadAvatar);

// Obtener todos los usuarios (solo admin)
router.get('/', verifyToken, verifyAdmin, getAllUsers);

// Eliminar usuario por ID (solo admin)
router.delete('/:id', verifyToken, verifyAdmin, deleteUser);


export default router;
