const express = require("express");
const cors = require("cors");
const path = require("path");
 
const logger = require("./middlewares/logger.middleware");
const errorHandler = require("./middlewares/error.middleware");
const notFound = require("./middlewares/common/notFound.middleware");
 
const app = express();
 
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);
 
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
 
app.get("/", (req, res) => {
  res.json({ success: true, message: "Product Management API is running" });
});
 
app.use("/api/auth", require("./routes/auth/auth.routes"));
app.use("/api/categories", require("./routes/category/category.routes"));
app.use("/api/products", require("./routes/product/product.routes"));
 
app.use(notFound);
app.use(errorHandler);
 
module.exports = app;