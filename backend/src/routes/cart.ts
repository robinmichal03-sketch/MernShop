import { Router } from "express";
import mongoose from "mongoose";
import Product from "../models/Product";

const router = Router();

router.post("/add", async (req, res) => {
  const { productId, quantity }: { productId: string; quantity: number } = req.body;

  if (quantity <= 0) {
    return res.status(400).json({ message: "Invalid quantity" });
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const product = await Product.findOneAndUpdate(
      { _id: productId, stock: { $gte: quantity } },
      { $inc: { stock: -quantity } },
      { new: true, session }
    );

    if (!product) {
      throw new Error("Insufficient stock");
    }

    await session.commitTransaction();
    session.endSession();

    res.json({
      productId,
      updatedStock: product.stock
    });
  } catch (err: any) {
    await session.abortTransaction();
    session.endSession();
    res.status(400).json({ message: err.message });
  }
});

export default router;
