
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./reduxSlices/authSlice";
import { api } from "./api"; 
import { productApi } from "./queries/products/product";
import { categoryApi } from "./queries/categories/categories";
import { cartApi } from "./queries/cart/cart";
import { wishApi } from "./queries/wish/wish.js";
import { orderApi } from "./queries/order/order.js";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    [api.reducerPath]: api.reducer, 
    [productApi.reducerPath]: productApi.reducer, 
    [categoryApi.reducerPath]: categoryApi.reducer,
    [cartApi.reducerPath] : cartApi.reducer,
    [wishApi.reducerPath] : wishApi.reducer,
    [orderApi.reducerPath] : orderApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
   .concat(api.middleware)
   .concat(productApi.middleware) 
   .concat(categoryApi.middleware)
   .concat(cartApi.middleware) 
   .concat(wishApi.middleware)
   .concat(orderApi.middleware), 
});
