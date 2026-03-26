const express = require("express");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImage,
} = require("../../controllers/product/product.controller");
const auth = require("../../middlewares/auth/auth.middleware");
const role = require("../../middlewares/auth/role.middleware");
const upload = require("../../config/upload");
const validate = require("../../middlewares/validation/validate.middleware");
const {
  createProductValidator,
  updateProductValidator,
} = require("../../middlewares/validation/product.validator");

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", auth, role("admin"), createProductValidator, validate, createProduct);
router.put("/:id", auth, role("admin"), updateProductValidator, validate, updateProduct);
router.delete("/:id", auth, role("admin"), deleteProduct);
router.post("/:id/upload-image", auth, role("admin"), upload.single("image"), uploadProductImage);

module.exports = router;
