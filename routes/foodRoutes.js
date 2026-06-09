const express = require("express");

const router = express.Router();

const auth =
require("../middleware/authMiddleware");

const admin =
require("../middleware/adminMiddleware");

const foodController =
require("../controllers/foodController");
// Public
router.get(
  "/",
  foodController.getFoods
);

router.get(
  "/:id",
  foodController.getFoodById
);

// Admin
router.post(
  "/",
  auth,
  admin,
  foodController.createFood
);

router.put(
  "/:id",
  auth,
  admin,
  foodController.updateFood
);

router.delete(
  "/:id",
  auth,
  admin,
  foodController.deleteFood
);

module.exports = router;