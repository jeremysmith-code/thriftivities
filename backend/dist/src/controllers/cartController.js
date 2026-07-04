"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeFromCart = exports.getCart = exports.addToCart = void 0;
const Cart_1 = __importDefault(require("../models/Cart"));
const addToCart = async (req, res) => {
    try {
        const { productId } = req.body;
        const userId = req.user._id;
        // Check if this product is already in the user's cart
        const existingItem = await Cart_1.default.findOne({
            user: userId,
            product: productId,
        });
        if (existingItem) {
            existingItem.quantity += 1;
            await existingItem.save();
            return res.json({
                message: "Cart updated successfully",
                cart: existingItem,
            });
        }
        const cartItem = await Cart_1.default.create({
            user: userId,
            product: productId,
            quantity: 1,
        });
        res.status(201).json({
            message: "Product added to cart",
            cart: cartItem,
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error",
        });
    }
};
exports.addToCart = addToCart;
const getCart = async (req, res) => {
    try {
        const cart = await Cart_1.default.find({
            user: req.user._id,
        }).populate("product");
        res.json(cart);
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error",
        });
    }
};
exports.getCart = getCart;
const removeFromCart = async (req, res) => {
    try {
        const cartItem = await Cart_1.default.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id,
        });
        if (!cartItem) {
            return res.status(404).json({
                message: "Cart item not found",
            });
        }
        res.json({
            message: "Item removed from cart",
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error",
        });
    }
};
exports.removeFromCart = removeFromCart;
