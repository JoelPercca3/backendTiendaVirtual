import express from 'express';
import cors from 'cors';
import { config } from './config/config.js';
import authRoutes from './routes/auth.routes.js';
import productRoutes from './routes/product.routes.js';
import categoryRoutes from './routes/category.routes.js';
import cartRoutes from './routes/cart.routes.js';
import orderRoutes from './routes/order.routes.js'; // importar rutas de pedidos
import orderItemRoutes from './routes/orderItem.routes.js';
import userRoutes from './routes/user.routes.js';
import path from 'path';
import reviewRoutes from './routes/review.Routes.js';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import productImageRoutes from './routes/productImage.routes.js';



// importa más rutas aquí


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes); // usar rutas de pedidos
app.use('/api/order-items', orderItemRoutes);
app.use('/api/users', userRoutes); // usar rutas de usuarios
app.use('/api/reviews', reviewRoutes); // usar rutas de reseñas
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));
app.use('/api/product-images', productImageRoutes); // usar rutas de imágenes de productos


// agrega más aquí

// Error 404
app.use((req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

// Levantar el servidor
app.listen(config.port, () => {
  console.log(`Servidor running en http://localhost:${config.port}`);
});
