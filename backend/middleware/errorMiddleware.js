const errorHandler = (err, req, res, next) => {
    console.error(err);
    console.log("Error name:", err.name);
    console.log("Error message:", err.message);

    if (err.name === "ValidationError") {
        return res.status(400).json({
            message: err.message
        });
    }

    if (err.name === "CastError") {
        return res.status(400).json({
            message: err.message
        });
    }

    res.status(500).json({
        message: "Internal Server Error"
    });
};

module.exports = errorHandler;