const db = require("../config/db");
const moment = require("moment");
const qs = require("qs");
const crypto = require("crypto");
exports.payCOD = (req, res) => {

  const { orderId } = req.body;

  db.query(
    `
    UPDATE orders
    SET payment_method='COD'
    WHERE id=?
    `,
    [orderId],
    (err) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message:
          "COD selected"
      });

    }
  );

};
exports.createVNPayPayment =
(req, res) => {

  const { orderId } = req.body;

  db.query(
    `
    SELECT *
    FROM orders
    WHERE id=?
    `,
    [orderId],
    (err, result) => {

      if (err) {
        return res.status(500).json(err);
      }

      const order = result[0];

      const amount =
        order.total_amount;

      const createDate =
        moment().format(
          "YYYYMMDDHHmmss"
        );

      const txnRef =
        Date.now();

      let vnp_Params = {

        vnp_Version: "2.1.0",

        vnp_Command: "pay",

        vnp_TmnCode:
          process.env.VNP_TMN_CODE,

        vnp_Amount:
          amount * 100,

        vnp_CurrCode: "VND",

        vnp_TxnRef: txnRef,

        vnp_OrderInfo:
          `Order ${orderId}`,

        vnp_OrderType:
          "other",

        vnp_ReturnUrl:
          process.env.VNP_RETURN_URL,

        vnp_CreateDate:
          createDate

      };

      const signData =
        qs.stringify(
          vnp_Params,
          { encode: false }
        );

      const secureHash =
        crypto
          .createHmac(
            "sha512",
            process.env
              .VNP_HASH_SECRET
          )
          .update(
            Buffer.from(
              signData,
              "utf-8"
            )
          )
          .digest("hex");

      vnp_Params[
        "vnp_SecureHash"
      ] = secureHash;

      const paymentUrl =
        process.env.VNP_URL +
        "?" +
        qs.stringify(
          vnp_Params,
          { encode: false }
        );

      res.json({
        paymentUrl
      });

    }
  );

};
exports.vnpayReturn =
(req, res) => {

  const {
    vnp_ResponseCode,
    vnp_TxnRef
  } = req.query;

  if (
    vnp_ResponseCode === "00"
  ) {

    db.query(
      `
      UPDATE orders
      SET
        payment_status='paid',
        status='confirmed'
      WHERE id=?
      `,
      [vnp_TxnRef]
    );

    return res.json({
      message:
        "Payment Success"
    });

  }

  db.query(
    `
    UPDATE orders
    SET payment_status='failed'
    WHERE id=?
    `,
    [vnp_TxnRef]
  );

  res.json({
    message:
      "Payment Failed"
  });

};