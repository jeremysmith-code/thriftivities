import { Response } from "express";
import Cart from "../models/Cart";
import { AuthRequest } from "../middleware/authMiddleware";

export const addToCart = async (req: AuthRequest, res: Response) => {
  try {
    const { productId } = req.body;

    const userId = req.user._id;

    // Check if this product is already in the user's cart
    const existingItem = await Cart.findOne({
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

    const cartItem = await Cart.create({
      user: userId,
      product: productId,
      quantity: 1,
    });

    res.status(201).json({
      message: "Product added to cart",
      cart: cartItem,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};
export const getCart = async (req: AuthRequest, res: Response) => {
  try {
    const cart = await Cart.find({
      user: req.user._id,
    }).populate("product");

    res.json(cart);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

export const removeFromCart = async (req: AuthRequest, res: Response) => {
  try {
    const cartItem = await Cart.findOneAndDelete({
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
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};
