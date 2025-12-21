// import { Router } from "express";
// import mongoose from "mongoose";
// import Product from "../models/Product";
// import { log } from "node:console";

// const router = Router();

// router.post("/add", async (req, res) => {
//   const { productId, quantity }: { productId: string; quantity: number } = req.body;

//   if (quantity <= 0) {
//     return res.status(400).json({ message: "Invalid quantity" });
//   }

//   const session = await mongoose.startSession();
//   session.startTransaction();

//   try {
//     const product = await Product.findOneAndUpdate(
//       { _id: productId, stock: { $gte: quantity } },
//       { $inc: { stock: -quantity } },
//       { new: true, session }
//     );
// console.log(quantity,"qqq");

//     if (!product) {
//       throw new Error("Insufficient stock");
//     }

//     await session.commitTransaction();
//     session.endSession();
//     console.log(productId, "pi");

//     res.json({
//       productId,
//       updatedStock: product.stock
//     });
//   } catch (err: any) {
//     await session.abortTransaction();
//     session.endSession();
//     res.status(400).json({ message: err.message });
//   }
// });

// export default router;


import { Router } from "express";
import mongoose from "mongoose";
import Product from "../models/Product";

const router = Router();
// router.post("/", async (req, res) => {
//   const { productId, quantity } = req.body;
// console.log(req.body,"dfdfdfd");

//   res.json({ productId, quantity });
// });

router.post("/add", async (req, res) => {
  const { productId, quantity } = req.body;
  console.log(quantity, typeof quantity,"qqqq");
  
  if (quantity <= 0) {
    return res.status(400).json({ message: "Invalid quantity" });
  }

  try {
    // 🔥 ATOMIC update
    const product = await Product.findOneAndUpdate(
      { _id: productId, stock: { $gte: quantity } },
      { $inc: { stock: -quantity } },
      { new: true }
    );
    console.log(product, "pooo");

    if (!product) {
      return res.status(400).json({
        message: "Insufficient stock"
      });
    }

    res.json({
      productId,
      quantity,
      updatedStock: product.stock
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
