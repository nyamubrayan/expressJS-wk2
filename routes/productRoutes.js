const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const validateProduct = require("../middleware/validateProduct");
const controller = require("../controllers/productController");

router.get("/", controller.getProducts);
router.get("/:id", controller.getProductById);
router.get("/stats/category", controller.getStatsByCategory);

router.post("/", auth, validateProduct, controller.createProduct);
router.put("/:id", auth, validateProduct, controller.updateProduct);
router.delete("/:id", auth, controller.deleteProduct);

module.exports = router;
