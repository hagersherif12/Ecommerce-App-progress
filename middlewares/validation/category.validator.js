const { body } = require("express-validator");

const createCategoryValidator = [
  body("name").trim().notEmpty().withMessage("Category name is required"),
  body("description").optional().isString().withMessage("Description must be a string"),
];

const updateCategoryValidator = [
  body("name").optional().trim().notEmpty().withMessage("Category name cannot be empty"),
  body("description").optional().isString().withMessage("Description must be a string"),
];

module.exports = {
  createCategoryValidator,
  updateCategoryValidator,
};
