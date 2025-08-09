import pool from '../models/db.js';




// Obtener todos los usuarios (admin)
export const getAllUsers = async (req, res) => {
  try {
const [rows] = await pool.execute(
  'SELECT id, name, email, role, avatar_url, created_at FROM users ORDER BY created_at DESC'
);    res.json(rows);
  } catch (err) {
    console.error('Error al obtener los usuarios:', err);
    res.status(500).json({ message: 'Error al obtener los usuarios' });
  }
};

// Eliminar usuario
export const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;
    await pool.execute('DELETE FROM users WHERE id = ?', [userId]);
    res.json({ message: 'Usuario eliminado correctamente' });
  } catch (err) {
    console.error('Error al eliminar usuario:', err);
    res.status(500).json({ message: 'Error al eliminar usuario' });
  }
};


// Obtener perfil del usuario autenticado
export const getUserProfile = async (req, res) => {
  const userId = req.user.id;

  try {
    const [rows] = await pool.execute(
      'SELECT id, name, email, avatar_url FROM users WHERE id = ?',
      [userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error('Error al obtener el perfil del usuario:', err);
    res.status(500).json({ message: 'Error al obtener el perfil del usuario' });
  }
};

// Actualizar nombre del usuario
export const updateUser = async (req, res) => {
  const userId = req.user.id;
  const { name } = req.body;

  if (!name || name.trim() === '') {
    return res.status(400).json({ message: 'El nombre no puede estar vacío' });
  }

  try {
    await pool.execute('UPDATE users SET name = ? WHERE id = ?', [name, userId]);
    res.json({ message: 'Usuario actualizado correctamente', name });
  } catch (err) {
    console.error('Error al actualizar el usuario:', err);
    res.status(500).json({ message: 'Error al actualizar el usuario' });
  }
};

// Subir avatar
export const uploadAvatar = async (req, res) => {
  try {
    const userId = req.user.id;
    const avatarPath = `/uploads/${req.file.filename}`;

    await pool.execute('UPDATE users SET avatar_url = ? WHERE id = ?', [avatarPath, userId]);

    res.json({ message: 'Avatar actualizado correctamente', avatar_url: avatarPath });
  } catch (err) {
    console.error('Error al subir avatar:', err);
    res.status(500).json({ message: 'Error al subir avatar' });
  }
};
