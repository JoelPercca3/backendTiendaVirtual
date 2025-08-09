// controllers/productImageController.js
import {
  createProductImage,
  getImagesByProductId,
  deleteImageById
} from '../models/productImageModel.js';

// 📌 Obtener imágenes por productId
export const getImagesByProductIdController = async (req, res) => {
  try {
    const productId = req.params.productId;
    const images = await getImagesByProductId(productId);
    res.json(images);
  } catch (err) {
    console.error('Error al obtener imágenes:', err);
    res.status(500).json({ message: 'Error al obtener imágenes' });
  }
};

// 📌 Subir imágenes
export const uploadProductImageController = async (req, res) => {
  try {
    const { productId, alt_text } = req.body;
    const files = req.files;

    if (!files || files.length === 0) {
      return res.status(400).json({ message: 'No se enviaron imágenes' });
    }

    const uploadedImages = [];
    for (const file of files) {
      const imageUrl = `/uploads/products/${file.filename}`;
      const result = await createProductImage({
        product_id: productId,
        image_url: imageUrl,
        alt_text: alt_text || ''
      });
      uploadedImages.push({ id: result.insertId, image_url: imageUrl });
    }

    res.status(201).json({
      message: 'Imágenes subidas correctamente',
      images: uploadedImages
    });
  } catch (err) {
    console.error('Error al subir imágenes:', err);
    res.status(500).json({ message: 'Error al subir imágenes' });
  }
};

// 📌 Eliminar imagen
export const deleteProductImageController = async (req, res) => {
  try {
    const imageId = req.params.id;
    await deleteImageById(imageId);
    res.json({ message: 'Imagen eliminada correctamente' });
  } catch (err) {
    console.error('Error al eliminar imagen:', err);
    res.status(500).json({ message: 'Error al eliminar imagen' });
  }
};
