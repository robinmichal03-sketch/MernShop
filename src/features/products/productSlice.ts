import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
    "products/fetch",
    async() => {
        const res = await fetch("http://localhost:5000/api/products");
        return res.json();
    }
);

const productSlice = createSlice({
    name:"products",
    initialState:{items:[], state:"idle"},
    reducers:{},
    extraReducers: (builder) => {
        builder.addCase(fetchProducts.fulfilled, (state, action)=>{
            state.items = action.payload;
        });
    },
});

export default productSlice.reducer;