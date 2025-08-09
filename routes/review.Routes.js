import express from 'express';
import { getReviews, createReview, getAverageRating } from '../controllers/reviewController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/average/:productId', getAverageRating);
router.get('/:productId', getReviews);
router.post('/', verifyToken, createReview);

export default router;