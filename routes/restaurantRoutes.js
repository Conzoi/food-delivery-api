const express = require("express");

const router = express.Router();

const auth =
require("../middleware/authMiddleware");

const admin =
require("../middleware/adminMiddleware");

const restaurantController =
require("../controllers/restaurantController");
// Public
router.get(
  "/",
  restaurantController.getRestaurants
);

router.get(
  "/:id",
  restaurantController.getRestaurantById
);

// Admin
router.post(
  "/",
  auth,
  admin,
  restaurantController.createRestaurant
);

router.put(
  "/:id",
  auth,
  admin,
  restaurantController.updateRestaurant
);

router.delete(
  "/:id",
  auth,
  admin,
  restaurantController.deleteRestaurant
);

module.exports = router;