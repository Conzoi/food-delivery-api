const express = require("express");

const router = express.Router();

const auth =
require("../middleware/authMiddleware");

const admin =
require("../middleware/adminMiddleware");

const orderController =
require("../controllers/orderController");
router.post(
  "/",
  auth,
  orderController.createOrder
);

router.get(
  "/",
  auth,
  orderController.getOrders
);

router.get(
  "/:id",
  auth,
  orderController.getOrderById
);

router.put(
  "/:id/status",
  auth,
  admin,
  orderController.updateOrderStatus
);

module.exports = router;