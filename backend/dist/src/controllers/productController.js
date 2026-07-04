"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getProductsByCategory = exports.getProductById = exports.getProducts = void 0;
const Product_1 = __importDefault(require("../models/Product"));
// Get all products
const getProducts = async (req, res) => {
    try {
        const products = await Product_1.default.find();
        res.status(200).json(products);
    }
    catch (error) {
        res.status(500).json({
            message: "Failed to fetch products",
        });
    }
};
exports.getProducts = getProducts;
// Get one product
const getProductById = async (req, res) => {
    console.log("Received ID:", req.params._id);
    try {
        const product = await Product_1.default.findById(req.params.id);
        if (!product) {
            res.status(404).json({
                message: "Product not found",
            });
            return;
        }
        res.status(200).json(product);
    }
    catch (error) {
        res.status(500).json({
            message: "Server error",
        });
    }
};
exports.getProductById = getProductById;
//get products by category
const getProductsByCategory = async (req, res) => {
    try {
        let category = req.params.category;
        if (category === "clothing") {
            category = "men's clothing";
        }
        if (category === "clothing") {
            category = "women's clothing";
        }
        const products = await Product_1.default.find({ category });
        res.status(200).json(products);
    }
    catch (error) {
        res.status(500).json({
            message: "Failed to fetch category",
        });
    }
};
exports.getProductsByCategory = getProductsByCategory;
