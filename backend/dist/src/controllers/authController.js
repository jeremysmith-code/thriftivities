"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const User_1 = __importDefault(require("../models/User"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const register = async (req, res) => {
    try {
        console.log(req.body);
        const { name, email, password } = req.body;
        // Check that all fields are provided
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please fill in all fields",
            });
        }
        // Check if the email is already registered
        const existingUser = await User_1.default.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists",
            });
        }
        // Encrypt the password
        const hashedPassword = await bcryptjs_1.default.hash(password, 10);
        // Create a new user
        const user = await User_1.default.create({
            name,
            email,
            password: hashedPassword,
        });
        res.status(201).json({
            message: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error",
        });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("email Received:", email);
        // Check for missing fields
        if (!email || !password) {
            return res.status(400).json({
                message: "Please provide email and password",
            });
        }
        // Find the user
        const users = await User_1.default.find();
        console.log("All users:", users);
        const user = await User_1.default.findOne({
            email: email.trim().toLowerCase(),
        });
        console.log("User found:", user);
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }
        // Compare passwords
        const isPasswordCorrect = await bcryptjs_1.default.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(401).json({
                message: "Invalid email or password",
            });
        }
        // Create JWT
        const secret = process.env.JWT_SECRET;
        if (!secret) {
            throw new Error("JWT_SECRET is not defined");
        }
        const options = {
            expiresIn: "7d",
        };
        const token = jsonwebtoken_1.default.sign({
            id: user._id.toString(),
        }, secret, options);
        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error",
        });
    }
};
exports.login = login;
