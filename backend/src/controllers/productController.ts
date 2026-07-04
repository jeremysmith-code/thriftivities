import { Request, Response } from "express";
import Product from "../models/Product";

// Get all products
export const getProducts = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const products = await Product.find();

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch products",
    });
  }
};

// Get one product
export const getProductById = async (
  req: Request,
  res: Response,
): Promise<void> => {
  console.log("Received ID:", req.params._id);
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404).json({
        message: "Product not found",
      });

      return;
    }

    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

//get products by category
export const getProductsByCategory = async (req: Request, res: Response) => {
  try {
    let category = req.params.category;

    if (category === "clothing") {
      category = "men's clothing";
    }

    if (category === "clothing") {
      category = "women's clothing";
    }

    const products = await Product.find({ category });

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch category",
    });
  }
};
