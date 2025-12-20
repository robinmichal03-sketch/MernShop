import { Schema, model, Document } from "mongoose";

export interface IProduct extends Document {
  name: string;
  price: number;
  image: string;
  stock: number;
  quantity: number;
  description: string;
}

const productSchema = new Schema<IProduct>({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, required: true, min: 0 },
  quantity: { type: Number, min: 0 },
  description: String
});

export default model<IProduct>("Product", productSchema);
