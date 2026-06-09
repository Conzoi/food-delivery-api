const db = require("../config/db");
exports.createOrder = (req, res) => {

  const userId = req.user.id;

  const sql = `
    SELECT
      c.id AS cart_id,
      ci.food_id,
      ci.quantity,
      f.price

    FROM carts c

    JOIN cart_items ci
      ON c.id = ci.cart_id

    JOIN foods f
      ON ci.food_id = f.id

    WHERE c.user_id = ?
  `;

  db.query(
    sql,
    [userId],
    (err, cartItems) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (cartItems.length === 0) {
        return res.status(400).json({
          message: "Cart is empty"
        });
      }

      let totalAmount = 0;

      cartItems.forEach(item => {
        totalAmount +=
          item.price * item.quantity;
      });

      db.query(
        `
        INSERT INTO orders
        (user_id,total_amount)
        VALUES (?,?)
        `,
        [userId, totalAmount],
        (err, orderResult) => {

          if (err) {
            return res.status(500).json(err);
          }

          const orderId =
            orderResult.insertId;

          let completed = 0;

          cartItems.forEach(item => {

            db.query(
              `
              INSERT INTO order_items
              (
                order_id,
                food_id,
                quantity,
                price
              )
              VALUES (?,?,?,?)
              `,
              [
                orderId,
                item.food_id,
                item.quantity,
                item.price
              ],
              (err) => {

                if (err) {
                  return res.status(500).json(err);
                }

                completed++;

                if (
                  completed ===
                  cartItems.length
                ) {

                  db.query(
                    `
                    DELETE ci
                    FROM cart_items ci
                    JOIN carts c
                    ON ci.cart_id = c.id
                    WHERE c.user_id=?
                    `,
                    [userId]
                  );

                  res.status(201).json({
                    message:
                      "Order created",
                    orderId
                  });

                }

              }
            );

          });

        }
      );

    }
  );

};
exports.getOrders = (req, res) => {

  db.query(
    `
    SELECT *
    FROM orders
    WHERE user_id=?
    ORDER BY created_at DESC
    `,
    [req.user.id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

};
exports.getOrderById = (req, res) => {

  const { id } = req.params;

  const sql = `
    SELECT
      oi.id,
      f.name,
      oi.quantity,
      oi.price

    FROM order_items oi

    JOIN foods f
      ON oi.food_id = f.id

    WHERE oi.order_id = ?
  `;

  db.query(
    sql,
    [id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

};
exports.updateOrderStatus =
(req, res) => {

  const { id } = req.params;

  const { status } =
    req.body;

  db.query(
    `
    UPDATE orders
    SET status=?
    WHERE id=?
    `,
    [status, id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message:
          "Order status updated"
      });

    }
  );

};
