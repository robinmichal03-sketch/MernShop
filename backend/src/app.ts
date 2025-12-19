// import express from "express";
// import cors from "cors";
// import productRoutes from "./routes/product";

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.use("/api/products", productRoutes);

// export default app;

import express from "express";
import cors from "cors";
import productRoutes from "./routes/product";
import cartRoutes from "./routes/cart";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);

export default app;
