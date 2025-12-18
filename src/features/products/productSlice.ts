import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
export const fetchProducts = createAsyncThunk(
    "products/fetch",
    async() => {
        const res = await fetch("http://localhost:5000/api/products");
        return res.json();
    }
);

const productSlice = createSlice({
    name: "products",
    initialState: { items: [] as any[], state: "idle" },
    reducers:{
        decrementStock: (state, action: PayloadAction<{ id: string; qty: number }>) => {
            const { id, qty } = action.payload;
            const item = state.items.find((it: any) => it._id === id);
            if (item) {
                if (item.countInStock !== undefined) {
                    item.countInStock = Math.max(0, item.countInStock - qty);
                } else if (item.stock !== undefined) {
                    item.stock = Math.max(0, item.stock - qty);
                } else {
                    // if no explicit stock field, create one and decrement from a default
                    const DEFAULT_STOCK = 10;
                    item.stock = Math.max(0, DEFAULT_STOCK - qty);
                }
            }
        },
    },
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.fulfilled, (state, action)=>{
            state.items = action.payload;
        });
    },
});

export const { decrementStock } = productSlice.actions;
export default productSlice.reducer;