// import { Router } from "express";
// import mongoose from "mongoose";
// import Product from "../models/Product";

// // Temporary in-memory demo stock for non-ObjectId example products (ex1/ex2).
// // TODO: remove this demo stock and related branches once real DB products are seeded.
// const DEMO_DEFAULT_STOCK = 10;
// const demoStock = new Map<string, number>();

// const router = Router();

// router.get("/", async (_req, res) => {
//     const products = await Product.find();
//     res.json(products);
// });

// // PATCH /api/products/:id/stock
// // body: { qtyChange: number }  (positive to increase stock, negative to decrease)
// router.patch('/:id/stock', async (req, res) => {
//     const { id } = req.params;
//     const { qtyChange } = req.body;
//     if (typeof qtyChange !== 'number') return res.status(400).json({ message: 'qtyChange number required' });
//     if (!mongoose.isValidObjectId(id)) {
//         const cur = demoStock.get(id) ?? DEMO_DEFAULT_STOCK;
//         const next = Math.max(0, cur + qtyChange);
//         demoStock.set(id, next);
//         return res.json({ _id: id, countInStock: next });
//     }
//     const product = await Product.findById(id);
//     if (!product) return res.status(404).json({ message: 'Product not found' });
//     product.countInStock = Math.max(0, (product.countInStock ?? 0) + qtyChange);
//     await product.save();
//     res.json(product);
// });

// // Reserve stock atomically: decrement only if enough stock available
// router.post('/:id/reserve', async (req, res) => {
//     const { id } = req.params;
//     const { qty } = req.body;
//     if (!Number.isInteger(qty) || qty <= 0) return res.status(400).json({ message: 'qty required' });

//     if (!mongoose.isValidObjectId(id)) {
//         const cur = demoStock.get(id) ?? DEMO_DEFAULT_STOCK;
//         if (cur < qty) return res.status(409).json({ message: 'Not enough stock' });
//         const next = cur - qty;
//         demoStock.set(id, next);
//         return res.json({ _id: id, countInStock: next });
//     }
//     const updated = await Product.findOneAndUpdate(
//         { _id: id, countInStock: { $gte: qty } },
//         { $inc: { countInStock: -qty } },
//         { new: true }
//     );

//     if (!updated) return res.status(409).json({ message: 'Not enough stock' });
//     return res.json(updated);
// });

// // Release stock: increment countInStock
// router.post('/:id/release', async (req, res) => {
//     const { id } = req.params;
//     const { qty } = req.body;
//     if (!Number.isInteger(qty) || qty <= 0) return res.status(400).json({ message: 'qty required' });

//     if (!mongoose.isValidObjectId(id)) {
//         const cur = demoStock.get(id) ?? DEMO_DEFAULT_STOCK;
//         const next = cur + qty;
//         demoStock.set(id, next);
//         return res.json({ _id: id, countInStock: next });
//     }

//     const updated = await Product.findByIdAndUpdate(
//         id,
//         { $inc: { countInStock: qty } },
//         { new: true }
//     );

//     if (!updated) return res.status(404).json({ message: 'Product not found' });
//     return res.json(updated);
// });

// export default router;

import { Router } from "express";
import Product from "../models/Product";

const router = Router();

router.get("/", async (_req, res) => {
  console.log("------------");
  
  const products = await Product.find();
  console.log(products,"ppppp");
  
  res.json(products);
});

export default router;
