function sendResponse(res, data, statusCode = 200) {
  return res.status(statusCode).json(data);
}

function catchError(req, res, error) {
  console.error("SERVER ERROR:", error);
  return res.status(500).json({
    error: 1,
    msg: "Internal server error",
    status: 500
  });
}

module.exports = { sendResponse, catchError };
