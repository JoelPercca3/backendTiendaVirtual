import bcrypt from 'bcrypt';
import { createUser, findUserByEmail } from '../models/userModel.js';
import { generateToken } from '../utils/generateToken.js';

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existingUser = await findUserByEmail(email);
    if (existingUser) return res.status(400).json({ message: 'El correo ya está registrado' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = await createUser(name, email, hashedPassword);

    const token = generateToken(userId);
    res.status(201).json({ id: userId, name, email, token });
  } catch (err) {
    console.error('Error al registrar:', err);
    res.status(500).json({ message: 'Error al registrar el usuario' });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await findUserByEmail(email);
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' });

    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) return res.status(401).json({ message: 'Contraseña incorrecta' });

    const token = generateToken(user.id, user.role); // ⬅️ Incluye el rol

    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role, // ⬅️ Devuelve el rol
      token
    });
  } catch (err) {
    res.status(500).json({ message: 'Error al iniciar sesión' });
  }
};

