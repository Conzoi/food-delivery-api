const db = require("../config/db");
exports.createFood = (req, res) => {

  const {
    restaurant_id,
    name,
    description,
    price,
    image
  } = req.body;

  const sql = `
    INSERT INTO foods
    (
      restaurant_id,
      name,
      description,
      price,
      image
    )
    VALUES (?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      restaurant_id,
      name,
      description,
      price,
      image
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.status(201).json({
        message: "Food created"
      });

    }
  );

};
exports.getFoods = (req, res) => {

  const sql = `
    SELECT
      f.*,
      r.name AS restaurant_name

    FROM foods f

    LEFT JOIN restaurants r
      ON f.restaurant_id = r.id
  `;

  db.query(
    sql,
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);

    }
  );

};
exports.getFoodById = (req, res) => {

  const { id } = req.params;

  const sql = `
    SELECT
      f.*,
      r.name AS restaurant_name

    FROM foods f

    LEFT JOIN restaurants r
      ON f.restaurant_id = r.id

    WHERE f.id = ?
  `;

  db.query(
    sql,
    [id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.length === 0) {

        return res.status(404).json({
          message: "Food not found"
        });

      }

      res.json(result[0]);

    }
  );

};
exports.updateFood = (req, res) => {

  const { id } = req.params;

  const {
    restaurant_id,
    name,
    description,
    price,
    image
  } = req.body;

  const sql = `
    UPDATE foods
    SET
      restaurant_id=?,
      name=?,
      description=?,
      price=?,
      image=?
    WHERE id=?
  `;

  db.query(
    sql,
    [
      restaurant_id,
      name,
      description,
      price,
      image,
      id
    ],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.affectedRows === 0) {

        return res.status(404).json({
          message: "Food not found"
        });

      }

      res.json({
        message: "Food updated"
      });

    }
  );

};
exports.deleteFood = (req, res) => {

  const { id } = req.params;

  db.query(
    "DELETE FROM foods WHERE id=?",
    [id],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      if (result.affectedRows === 0) {

        return res.status(404).json({
          message: "Food not found"
        });

      }

      res.json({
        message: "Food deleted"
      });

    }
  );

};