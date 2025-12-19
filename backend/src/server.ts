import dotenv from "dotenv";
dotenv.config();
import app from "./app";
import { connectDB } from "./config/db";

connectDB();

app.listen(5000, () => console.log("Server running on port 5000"));

// import mongoose from "mongoose";
// import app from "./app";

// mongoose.connect("mongodb://127.0.0.1:27017/eshop");

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });
