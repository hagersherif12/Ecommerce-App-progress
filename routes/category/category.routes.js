const express = require("express");
const {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../../controllers/category/category.controller");
const auth = require("../../middlewares/auth/auth.middleware");
const role = require("../../middlewares/auth/role.middleware");
const validate = require("../../middlewares/validation/validate.middleware");
const {
  createCategoryValidator,
  updateCategoryValidator,
} = require("../../middlewares/validation/category.validator");

const router = express.Router();

router.get("/", getCategories);
router.get("/:id", getCategoryById);
router.post("/", auth, role("admin"), createCategoryValidator, validate, createCategory);
router.put("/:id", auth, role("admin"), updateCategoryValidator, validate, updateCategory);
router.delete("/:id", auth, role("admin"), deleteCategory);

module.exports = router;
