const express = require("express");

const router =
  express.Router();

const auth =
require("../middleware/authMiddleware");

const paymentController =
require("../controllers/paymentController");

router.post(
  "/cod",
  auth,
  paymentController.payCOD
);

router.post(
  "/vnpay",
  auth,
  paymentController
    .createVNPayPayment
);

router.get(
  "/vnpay-return",
  paymentController.vnpayReturn
);

module.exports = router;