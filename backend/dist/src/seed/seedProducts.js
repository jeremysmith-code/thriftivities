"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const mongoose_1 = __importDefault(require("mongoose"));
const Product_1 = __importDefault(require("../models/Product"));
dotenv_1.default.config();
async function seedProducts() {
    try {
        // Connect to MongoDB
        await mongoose_1.default.connect(process.env.MONGO_URI);
        // Fetch products from the Fake Store API
        const response = await fetch("https://fakestoreapi.com/products");
        const products = await response.json();
        // Clear existing products (optional)
        await Product_1.default.deleteMany({});
        // Insert the fetched products
        await Product_1.default.insertMany(products);
        console.log("✅ Products imported successfully!");
        process.exit();
    }
    catch (error) {
        console.error("❌ Error seeding products:", error);
        process.exit(1);
    }
}
seedProducts();
