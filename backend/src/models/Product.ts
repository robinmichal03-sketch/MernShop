import { Schema, model } from "mongoose";

const productSchema = new Schema({
name: String,
price: Number,
image: String,
countInStock: { type: Number, required: true }
});

export default model("Product", productSchema);