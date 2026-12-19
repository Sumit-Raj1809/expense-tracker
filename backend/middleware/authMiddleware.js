const jwt = require("jsonwebtoken");
const User = require("../models/User");
const mongoose = require("mongoose");

async function protect(req, res, next) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            message: "Authentication token required"
        });
    }

    const token = authHeader.split(" ")[1];

    let decoded;

    try {
        decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );
    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }

    if (!mongoose.isValidObjectId(decoded.userId)) {
        return res.status(401).json({
            message: "Invalid token identity"
        });
    }

    try {
        const user = await User.findById(decoded.userId);

        if (!user) {
            return res.status(401).json({
                message: "User no longer exists"
            });
        }

        req.user = user;

        next();

    } catch (error) {
        next(error);
    }
}

module.exports = protect;