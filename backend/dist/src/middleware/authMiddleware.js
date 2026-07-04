"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.protect = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const User_1 = __importDefault(require("../models/User"));
const protect = async (req, res, next) => {
    try {
        let token;
        // Check if the Authorization header exists
        if (req.headers.authorization &&
            req.headers.authorization.startsWith("Bearer ")) {
            token = req.headers.authorization.split(" ")[1];
        }
        // No token found
        if (!token) {
            return res.status(401).json({
                message: "Not authorized. Please log in.",
            });
        }
        // Verify the JWT
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
        // Find the user
        const user = await User_1.default.findById(decoded.id).select("-password");
        // User no longer exists
        if (!user) {
            return res.status(401).json({
                message: "User no longer exists.",
            });
        }
        // Attach the user to the request
        req.user = user;
        next();
    }
    catch (error) {
        return res.status(401).json({
            message: "Invalid token.",
        });
    }
};
exports.protect = protect;
