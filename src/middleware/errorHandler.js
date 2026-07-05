const { ZodError } = require("zod");

function errorHandler(err, req, res, next) {
    if (err instanceof ZodError) {
        return res.status(400).json({
            error: "Validation error",
            details: err.errors
        });
    }

    if (err.code === "P2002") {
        return res.status(409).json({
            error: "Duplicate value",
            message: "ISBAN must be unique"
        });
    }

    if (err.code === "P2025") {
        return res.status(404).json({
            error: "Resource not found"
        });
    }

    console.error(err);

    res.status(500).json({
        error: "Internal server error"
    });
}

module.exports = errorHandler;