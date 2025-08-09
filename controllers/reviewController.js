import { getReviewsByProduct, addReview } from '../models/reviewModel.js';
import pool from '../models/db.js';

export const getReviews = async (req, res) => {
  try {
    const { productId } = req.params;
    const reviews = await getReviewsByProduct(productId);
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener reseñas' });
  }
};

export const createReview = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { product_id, rating, comment } = req.body;
    const id = await addReview({ product_id, user_id, rating, comment });
    res.status(201).json({ message: 'Reseña agregada', id });
  } catch (err) {
    res.status(500).json({ message: 'Error al agregar reseña' });
  }
};

export const getAverageRating = async (req, res) => {
  try {
    const { productId } = req.params;
    
    if (!productId) {
      return res.status(400).json({ message: 'Product ID es requerido' });
    }

    const [rows] = await pool.query(
      'SELECT ROUND(AVG(CAST(rating AS DECIMAL(3,2))), 1) AS average, COUNT(*) as total_reviews FROM reviews WHERE product_id = ? AND rating IS NOT NULL',
      [productId]
    );
    
    const result = {
      average: rows[0].average ? parseFloat(rows[0].average) : 0,
      total_reviews: rows[0].total_reviews || 0
    };
    
    res.json(result);
    
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener promedio de reseñas' });
  }
};