import jwt from 'jsonwebtoken';
import { config } from '../config/config.js';

// middlewares/authMiddleware.js
export const verifyAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return res.status(403).json({ message: 'Acceso denegado: solo administradores' });
  }
};


export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token no proporcionado' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    req.user = decoded; // Aquí debe venir: { id, name, role }
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token inválido' });
  }
};
