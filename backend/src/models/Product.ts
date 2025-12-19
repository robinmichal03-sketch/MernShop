// import { Schema, model } from "mongoose";

// const productSchema = new Schema({
// name: String,
// price: Number,
// image: String,
// countInStock: { type: Number, required: true }
// });

// export default model("Product", productSchema);


import { Schema, model, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  price: number;
  stock: number;
  description: string;
}

const productSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true, min: 0 },
  description: String
});

export default model<IProduct>("Product", productSchema);
