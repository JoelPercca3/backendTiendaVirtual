// routes/productRoutes.js
import express from "express";
import {
   getProductsByCategoryName,
  getAllProducts,
  getProductById,
  addProduct,
  editProduct,
  removeProduct,
} from "../controllers/productController.js";
import { uploadMultiple } from "../middlewares/upload.js";

const router = express.Router();

router.get("/category/:category", getProductsByCategoryName);

router.get("/", getAllProducts);
router.get("/:id", getProductById);
router.post("/", uploadMultiple, addProduct);
router.put("/:id", uploadMultiple, editProduct);
router.delete("/:id", removeProduct);

export default router;
