const express = require("express");
const { register, login } = require("../../controllers/auth/auth.controller");
const { registerValidator, loginValidator } = require("../../middlewares/validation/auth.validator");
const validate = require("../../middlewares/validation/validate.middleware");

const router = express.Router();

router.post("/register", registerValidator, validate, register);
router.post("/login", loginValidator, validate, login);

module.exports = router;
