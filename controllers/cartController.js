const db = require("../config/db");
exports.addToCart = (req, res) => {

  const userId = req.user.id;

  const {
    food_id,
    quantity
  } = req.body;

  db.query(
    "SELECT * FROM carts WHERE user_id=?",
    [userId],
    (err, cartResult) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (cartResult.length === 0) {

        db.query(
          "INSERT INTO carts(user_id) VALUES(?)",
          [userId],
          (err, newCart) => {

            if (err) {
              return res.status(500).json(err);
            }

            insertCartItem(
              newCart.insertId
            );

          }
        );

      } else {

        insertCartItem(
          cartResult[0].id
        );

      }

      function insertCartItem(cartId) {

        db.query(
          `
          INSERT INTO cart_items
          (
            cart_id,
            food_id,
            quantity
          )
          VALUES (?,?,?)
          `,
          [
            cartId,
            food_id,
            quantity
          ],
          (err) => {

            if (err) {
              return res.status(500).json(err);
            }

            res.json({
              message:
                "Added to cart"
            });

          }
        );

      }

    }
  );

};
exports.getCart = (req, res) => {

  const userId = req.user.id;

  const sql = `
    SELECT
      ci.id,
      f.name,
      f.price,
      ci.quantity,

      (
        f.price * ci.quantity
      ) AS subtotal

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
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

};
exports.updateCartItem = (req, res) => {

  const { id } = req.params;

  const { quantity } =
    req.body;

  db.query(
    `
    UPDATE cart_items
    SET quantity=?
    WHERE id=?
    `,
    [quantity, id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message:
          "Cart updated"
      });

    }
  );

};
exports.removeCartItem = (req, res) => {

  const { id } = req.params;

  db.query(
    `
    DELETE FROM cart_items
    WHERE id=?
    `,
    [id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message:
          "Item removed"
      });

    }
  );

};
