const express = require("express");

const router = express.Router();

const auth =
require("../middleware/authMiddleware");

const cartController =
require("../controllers/cartController");
router.post(
  "/",
  auth,
  cartController.addToCart
);

router.get(
  "/",
  auth,
  cartController.getCart
);

router.put(
  "/:id",
  auth,
  cartController.updateCartItem
);

router.delete(
  "/:id",
  auth,
  cartController.removeCartItem
);

module.exports = router;