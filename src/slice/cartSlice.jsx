// cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const savedCart = JSON.parse(localStorage.getItem('cart')) || [];

const cartSlice = createSlice({
  name: 'cart',
  initialState: savedCart,
  reducers: {
    addProduct: (state, action) => {
      const existing = state.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.qty += action.payload.qty;
      } else {
        state.push({ ...action.payload });
      }
      localStorage.setItem('cart', JSON.stringify(state));
    },
    removeProduct: (state, action) => {
      const updated = state.filter((item) => item.id !== action.payload);
      localStorage.setItem('cart', JSON.stringify(updated));
      return updated;
    },
    clearCart: () => {
      localStorage.removeItem('cart');
      return [];
    },
    updateQty: (state, action) => {
      const { id, delta } = action.payload;
      const product = state.find((item) => item.id === id);
      if (product) {
        product.qty += delta;
        if (product.qty < 1) product.qty = 1;
      }
      localStorage.setItem('cart', JSON.stringify(state));
    },
  },
});

export const { addProduct, removeProduct, clearCart, updateQty } = cartSlice.actions;
export default cartSlice.reducer;
