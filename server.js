require("dotenv").config();

const express = require("express");
const cors = require("cors");

const db = require("./config/db");

const authRoutes =
require("./routes/authRoutes");
const auth =
require("./middleware/authMiddleware");
const restaurantRoutes =
require("./routes/restaurantRoutes");
const foodRoutes =
require("./routes/foodRoutes");
const cartRoutes =
require("./routes/cartRoutes");
const orderRoutes =
require("./routes/orderRoutes");
const paymentRoutes =
require("./routes/paymentRoutes");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {

  res.json({
    message:
      "Food Delivery API Running"
  });

});
app.use(
  "/api/payment",
  paymentRoutes
);
app.use(
  "/api/orders",
  orderRoutes
);
app.use(
  "/api/cart",
  cartRoutes
);
app.use(
  "/api/foods",
  foodRoutes
);
app.use(
  "/api/restaurants",
  restaurantRoutes
);
app.use(
  "/api/auth",
  authRoutes
);
app.get(
  "/profile",
  auth,
  (req, res) => {

    res.json(req.user);

  }
);
const PORT =
process.env.PORT || 5002;

app.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );

});