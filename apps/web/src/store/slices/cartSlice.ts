import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, CartState, Coupon } from '@shopflow/types';

const CART_STORAGE_KEY = 'shopflow_cart';

// Load cart from localStorage
function loadCart(): CartItem[] {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

// Save cart to localStorage
function saveCart(items: CartItem[]): void {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

const initialState: CartState = {
  items: loadCart(),
  isLoading: false,
  coupon: null,
};

// Calculate cart totals
function calculateTotals(items: CartItem[], coupon: Coupon | null) {
  const subtotal = items.reduce(
    (sum, item) => sum + (item.salePrice || item.price) * item.quantity,
    0
  );
  
  let discount = 0;
  if (coupon) {
    if (coupon.type === 'percent') {
      discount = (subtotal * coupon.value) / 100;
      if (coupon.maxDiscount) {
        discount = Math.min(discount, coupon.maxDiscount);
      }
    } else {
      discount = coupon.value;
    }
  }
  
  const shipping = subtotal > 500 ? 0 : 50;
  const tax = (subtotal - discount) * 0.18; // 18% GST
  const total = subtotal - discount + shipping + tax;
  
  return { subtotal, discount, shipping, tax, total };
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: (
      state,
      action: PayloadAction<Omit<CartItem, 'quantity'> & { quantity?: number }>
    ) => {
      const { productId, variantId, product, variant, title, price, salePrice, image, maxQuantity } = action.payload;
      const quantity = action.payload.quantity || 1;
      
      const existingIndex = state.items.findIndex(
        (item) => item.productId === productId && item.variantId === variantId
      );
      
      if (existingIndex > -1) {
        const newQty = state.items[existingIndex].quantity + quantity;
        state.items[existingIndex].quantity = Math.min(newQty, maxQuantity);
      } else {
        state.items.push({
          productId,
          variantId,
          product,
          variant,
          title,
          price,
          salePrice,
          quantity,
          image,
          maxQuantity,
        });
      }
      
      saveCart(state.items);
    },
    
    removeItem: (state, action: PayloadAction<{ productId: string; variantId?: string }>) => {
      const { productId, variantId } = action.payload;
      state.items = state.items.filter(
        (item) => !(item.productId === productId && item.variantId === variantId)
      );
      saveCart(state.items);
    },
    
    updateQuantity: (
      state,
      action: PayloadAction<{ productId: string; variantId?: string; quantity: number }>
    ) => {
      const { productId, variantId, quantity } = action.payload;
      const item = state.items.find(
        (i) => i.productId === productId && i.variantId === variantId
      );
      
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(
            (i) => !(i.productId === productId && i.variantId === variantId)
          );
        } else {
          item.quantity = Math.min(quantity, item.maxQuantity);
        }
      }
      
      saveCart(state.items);
    },
    
    clearCart: (state) => {
      state.items = [];
      state.coupon = null;
      saveCart([]);
    },
    
    applyCoupon: (state, action: PayloadAction<Coupon>) => {
      state.coupon = action.payload;
    },
    
    removeCoupon: (state) => {
      state.coupon = null;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const {
  addItem,
  removeItem,
  updateQuantity,
  clearCart,
  applyCoupon,
  removeCoupon,
  setLoading,
} = cartSlice.actions;

export default cartSlice.reducer;

