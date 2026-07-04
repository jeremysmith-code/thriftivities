import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "../models/Product";

dotenv.config();

async function seedProducts() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI as string);

    // Fetch products from the Fake Store API
    const response = await fetch("https://fakestoreapi.com/products");
    const products = await response.json();

    // Clear existing products (optional)
    await Product.deleteMany({});

    // Insert the fetched products
    await Product.insertMany(products);

    console.log("✅ Products imported successfully!");

    process.exit();
  } catch (error) {
    console.error("❌ Error seeding products:", error);
    process.exit(1);
  }
}

seedProducts();
