const express = require("express");
const router = express.Router();
const { operatorDetailsFetch ,  upsertOperatorDetails } = require("../controllers/opreatorcontroller");
const { body, query, validationResult } = require("express-validator");

// Handle validation errors
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 1,
      msg: errors.array()[0].msg,
      status: 3,
    });
  }
  next();
};

// POST /getOperatorBymobile
router.post(
  "/getOperatorBymobile",
  body("mobile_no", "please enter 10 digit mobile number").matches(/^[1-9][0-9]{9}$/),
  validate,
  operatorDetailsFetch
);

// GET /getOperatorBymobile
router.get(
  "/getOperatorBymobile",
  query("mobile_no", "please enter 10 digit mobile number").matches(/^[1-9][0-9]{9}$/),
  validate,
  operatorDetailsFetch
);
// POST /upsertOperatorDetails
router.post(
  "/upsertOperatorDetails",
  body("mobile_no", "please enter 10 digit mobile number").matches(
    /^[1-9][0-9]{9}$/
  ),
  body("operator_name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("operator_name cannot be empty"),
  body("operator_code")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("operator_code cannot be empty"),
  body("circle_name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("circle_name cannot be empty"),
  validate,
  upsertOperatorDetails
);


module.exports = router;
