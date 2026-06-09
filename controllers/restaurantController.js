const db = require("../config/db");
exports.createRestaurant = (req, res) => {

  const {
    name,
    address,
    phone,
    image
  } = req.body;

  const sql = `
    INSERT INTO restaurants
    (name,address,phone,image)
    VALUES (?,?,?,?)
  `;

  db.query(
    sql,
    [
      name,
      address,
      phone,
      image
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(201).json({
        message: "Restaurant created"
      });

    }
  );

};
exports.getRestaurants = (req, res) => {

  db.query(
    "SELECT * FROM restaurants",
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

};
exports.getRestaurantById = (req, res) => {

  const { id } = req.params;

  db.query(
    "SELECT * FROM restaurants WHERE id=?",
    [id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {

        return res.status(404).json({
          message: "Restaurant not found"
        });

      }

      res.json(result[0]);

    }
  );

};
exports.updateRestaurant = (req, res) => {

  const { id } = req.params;

  const {
    name,
    address,
    phone,
    image
  } = req.body;

  const sql = `
    UPDATE restaurants
    SET
      name=?,
      address=?,
      phone=?,
      image=?
    WHERE id=?
  `;

  db.query(
    sql,
    [
      name,
      address,
      phone,
      image,
      id
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.affectedRows === 0) {

        return res.status(404).json({
          message: "Restaurant not found"
        });

      }

      res.json({
        message: "Restaurant updated"
      });

    }
  );

};
exports.deleteRestaurant = (req, res) => {

  const { id } = req.params;

  db.query(
    "DELETE FROM restaurants WHERE id=?",
    [id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.affectedRows === 0) {

        return res.status(404).json({
          message: "Restaurant not found"
        });

      }

      res.json({
        message: "Restaurant deleted"
      });

    }
  );

};