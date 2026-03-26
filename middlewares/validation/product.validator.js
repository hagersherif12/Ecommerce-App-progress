const { body } = require("express-validator");

const createProductValidator = [
  body("name").trim().notEmpty().withMessage("Product name is required"),
  body("description").optional().isString().withMessage("Description must be a string"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be a valid positive number"),
  body("categoryId").isMongoId().withMessage("Valid categoryId is required"),
];

const updateProductValidator = [
  body("name").optional().trim().notEmpty().withMessage("Product name cannot be empty"),
  body("description").optional().isString().withMessage("Description must be a string"),
  body("price")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Price must be a valid positive number"),
  body("categoryId").optional().isMongoId().withMessage("categoryId must be a valid Mongo ID"),
];

module.exports = {
  createProductValidator,
  updateProductValidator,
};
