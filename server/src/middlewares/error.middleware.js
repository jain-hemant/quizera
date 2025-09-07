// middlewares/errorHandler.js
function errorHandler(error, request, response, next) {
    console.error(error.stack); // log error

    response.status(error.status || 500).json({
        success: false,
        message: error.message || "Internal Server Error",
    });
}

export default errorHandler;
