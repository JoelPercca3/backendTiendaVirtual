import {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} from '../models/categoryModel.js';


export const getCategories = async (req, res) => {
  try {
    const categories = await getAllCategories();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener categorías' });
  }
};

export const getCategory = async (req, res) => {
  try {
    const category = await getCategoryById(req.params.id);
    if (!category) return res.status(404).json({ message: 'Categoría no encontrada' });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener la categoría' });
  }
};

export const addCategory = async (req, res) => {
  try {
    const id = await createCategory(req.body);
    res.status(201).json({ message: 'Categoría creada', id });
  } catch (err) {
    res.status(500).json({ message: 'Error al crear la categoría' });
  }
};

export const editCategory = async (req, res) => {
  try {
    await updateCategory(req.params.id, req.body);
    res.json({ message: 'Categoría actualizada' });
  } catch (err) {
    res.status(500).json({ message: 'Error al actualizar la categoría' });
  }
};

export const removeCategory = async (req, res) => {
  try {
    await deleteCategory(req.params.id);
    res.json({ message: 'Categoría eliminada' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar la categoría' });
  }
};
