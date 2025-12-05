const knexdb = require("../config/db");
const tables = require("../config/tables");
const { sendResponse, catchError } = require("../utils/response");
const { clientOrderStatus } = require("../utils/constants");


const operatorDetailsFetch = async (req, res) => {
  try {
    const reqData = req.method === "POST" ? req.body : req.query;

    // field check
    if (!reqData.mobile_no) {
      return sendResponse(
        res,
        {
          error: 1,
          msg: "Mobile number is required",
          status: clientOrderStatus.cancel,
          operatorDetails: [],
        },
        400
      );
    }

    const mobileNo = reqData.mobile_no.toString(); //Extracts mobile number 
    const mobile_code = mobileNo.substring(0, 5);

    //db query
    const results = await knexdb
      .select("operator_name", "operator_code", "circle_name")
      .from(tables.operatorDetails)
      .where("mobile_code", mobile_code);

    // if no data found
    if (results.length === 0) {
      return sendResponse(
        res,
        {
          error: 1,
          msg: "Mobile data not found",
          status: clientOrderStatus.cancel,
          operatorDetails: [],
        },
        200
      );
    }

    // SUCCESS RESPONSE
    return sendResponse(
      res,
      {
        error: 0,
        msg: "Mobile data fetched successfully",
        status: clientOrderStatus.success,
        operatorDetails: results[0],
      },
      200
    );
  } catch (error) {
    return catchError(req, res, error);
  }
};

//UPSERT FUNCTION (Insert or Update)
const upsertOperatorDetails = async (req, res) => {
  try {
    const reqData = req.body;

    if (!reqData.mobile_no) {
      return sendResponse(
        res,
        {
          error: 1,
          msg: "Mobile number is required",
          status: clientOrderStatus.cancel,
        },
        400
      );
    }

    const mobileNo = reqData.mobile_no.toString();
    const mobile_code = mobileNo.substring(0, 5);

    // Helper function to clean and validate fields
    function cleanField(field) {
      if (field === null) return null; 
      if (typeof field === "string") {
        const trimmed = field.trim();
        return trimmed === "" ? undefined : trimmed; // Ignore empty strings
      }
      return field;
    }

    // only include provided fields
    const upsertData = { mobile_code };
    const updateData = {};

    const operatorName = cleanField(reqData.operator_name);
    if (operatorName !== undefined) {
      upsertData.operator_name = operatorName; //upsert = Insert data
      updateData.operator_name = operatorName; // Update = update data
    }

    const operatorCode = cleanField(reqData.operator_code);
    if (operatorCode !== undefined) {
      upsertData.operator_code = operatorCode;
      updateData.operator_code = operatorCode;
    }

    const circleName = cleanField(reqData.circle_name);
    if (circleName !== undefined) {
      upsertData.circle_name = circleName;
      updateData.circle_name = circleName;
    }

    const circleCode = reqData.circle_code;
    if (circleCode !== undefined && circleCode !== null && circleCode !== "") {
      upsertData.circle_code = circleCode;
      updateData.circle_code = circleCode;
    }

    // Check if we have any fields to upsert (besides mobile_code)
    if (Object.keys(updateData).length === 0) {
      return sendResponse(
        res,
        {
          error: 1,
          msg: "No valid fields provided for upsert",
          status: clientOrderStatus.cancel,
        },
        400
      );
    }

    // MySQL upsert with ONLY provided fields
    await knexdb.raw(
      `INSERT INTO ?? SET ? ON DUPLICATE KEY UPDATE ?`,
      [tables.operatorDetails, upsertData, updateData]
    );

    // Fetch the final result
    const results = await knexdb
      .select("operator_name", "operator_code", "circle_name", "circle_code")
      .from(tables.operatorDetails)
      .where("mobile_code", mobile_code);

    return sendResponse(
      res,
      {
        error: 0,
        msg: "Operator details upserted successfully",
        status: clientOrderStatus.success,
        operatorDetails: results[0],
      },
      200
    );
  } catch (error) {
    return catchError(req, res, error);
  }
};

module.exports = { operatorDetailsFetch, upsertOperatorDetails };
