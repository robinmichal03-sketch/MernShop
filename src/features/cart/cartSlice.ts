import { createSlice } from "@reduxjs/toolkit";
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
    },
});

export const { addToCart } = cartSlice.actions;
export default cartSlice.reducer;