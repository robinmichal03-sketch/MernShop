
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async () => {
    const res = await fetch("http://localhost:5000/api/products");
    return res.json();
  }
);

export const updateStock = createAsyncThunk(
  "products/updateStock",
  async ({ id, change }: { id: string; change: number }) => {
    const res = await fetch(`http://localhost:5000/api/products/${id}/stock`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ qtyChange: change }),
    });
    if (!res.ok) throw new Error("Failed to update stock");
    return res.json();
  }
);

export const reserveStock = createAsyncThunk(
  "products/reserveStock",
  async ({ id, qty }: { id: string; qty: number }) => {
    const res = await fetch(`http://localhost:5000/api/products/${id}/reserve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ qty }),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || "Failed to reserve stock");
    }
    return res.json();
  }
);

export const releaseStock = createAsyncThunk(
  "products/releaseStock",
  async ({ id, qty }: { id: string; qty: number }) => {
    const res = await fetch(`http://localhost:5000/api/products/${id}/release`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ qty }),
    });
    if (!res.ok) throw new Error("Failed to release stock");
    return res.json();
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: { items: [] as any[], state: "idle" },

  reducers: {
    decrementStock: (
      state,
      action: PayloadAction<{ id: string; qty: number }>
    ) => {
      const { id, qty } = action.payload;
      const item = state.items.find((it: any) => it._id === id);
      if (item?.countInStock !== undefined) {
        item.countInStock = Math.max(0, item.countInStock - qty);
      }
    },

    incrementStock: (
      state,
      action: PayloadAction<{ id: string; qty: number }>
    ) => {
      const { id, qty } = action.payload;
      const item = state.items.find((it: any) => it._id === id);
      if (item?.countInStock !== undefined) {
        item.countInStock += qty;
      }
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.items = action.payload;
    });

    builder.addCase(updateStock.fulfilled, (state, action) => {
      const updated = action.payload;
      const idx = state.items.findIndex((p: any) => p._id === updated._id);
      if (idx !== -1) state.items[idx] = updated;
    });

    builder.addCase(reserveStock.fulfilled, (state, action) => {
      const updated = action.payload;
      const idx = state.items.findIndex((p: any) => p._id === updated._id);
      if (idx !== -1) state.items[idx] = updated;
    });

    builder.addCase(releaseStock.fulfilled, (state, action) => {
      const updated = action.payload;
      const idx = state.items.findIndex((p: any) => p._id === updated._id);
      if (idx !== -1) state.items[idx] = updated;
    });
  },
});


export const { decrementStock, incrementStock } = productSlice.actions;
export default productSlice.reducer;

// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import type { Product } from "../../types/product";

// interface ProductState {
//   items: Product[];
// }

// const initialState: ProductState = {
//   items: []
// };

// export const fetchProducts = createAsyncThunk<Product[]>(
//   "products/fetch",
//   async () => {
//     const res = await fetch("http://localhost:5000/api/products");
//     return res.json();
//   }
// );

// export const addToCart = createAsyncThunk<
//   { productId: string; updatedStock: number },
//   { productId: string; quantity: number }
// >("cart/add", async ({ productId, quantity }) => {
//   const res = await fetch("http://localhost:5000/api/cart/add", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ productId, quantity })
//   });

//   if (!res.ok) {
//     throw new Error((await res.json()).message);
//   }

//   return res.json();
// });

// const productSlice = createSlice({
//   name: "products",
//   initialState,
//   reducers: {},
//   extraReducers: (builder) => {
//     builder.addCase(fetchProducts.fulfilled, (state, action) => {
//       state.items = action.payload;
//     });

//     builder.addCase(addToCart.fulfilled, (state, action) => {
//       const product = state.items.find(
//         (p) => p._id === action.payload.productId
//       );
//       if (product) {
//         product.stock = action.payload.updatedStock;
//       }
//     });
//   }
// });

// export default productSlice.reducer;
