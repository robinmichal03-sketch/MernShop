import { createAsyncThunk,createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface CartItem {
    _id: string;
    name: string;
    price: number;
    qty: number;
}

const cartSlice = createSlice({
    name: "cart",
    initialState: [] as CartItem[],
    reducers: {
        addToCart: (state, action: PayloadAction<CartItem>) => {
            const payload = action.payload;
            const existing = state.find((it) => it._id === payload._id);
            if (existing) {
                existing.qty += payload.qty;
            } else {
                state.push(payload);
            }
        },
        setQty: (
            state,
            action: PayloadAction<{ id: string; qty: number }>
        ) => {
            const item = state.find((i) => i._id === action.payload.id);
            if (item) item.qty = action.payload.qty;
        },
        removeFromCart: (
            state,
            action: PayloadAction<{ id: string }>
        ) => {
            return state.filter(i => i._id !== action.payload.id);
        },
    },
});

export const { addToCart, removeFromCart, setQty } = cartSlice.actions;
export default cartSlice.reducer;
