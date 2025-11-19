import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "./api/authApi";
import { productsApi } from "./api/productsApi";
import salesOrderReducer from "./slices/salesOrderSlice";
import authReducer from "./slices/authSlice";
import filterReducer from "./slices/filtersSlice";
import cartReducer from "./slices/cartSlice";
import { userApi } from "./api/userApi";
import { orderApi } from "./api/orderApi";
import { itemsApi } from "./api/itemsApi";
import { salesOrdApi } from "./api/salesOrdApi";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    filters: filterReducer,
    salesOrder: salesOrderReducer,
    [authApi.reducerPath]: authApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [orderApi.reducerPath]: orderApi.reducer,
    [itemsApi.reducerPath]: itemsApi.reducer,
    [salesOrdApi.reducerPath]: salesOrdApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(authApi.middleware)
      .concat(productsApi.middleware)
      .concat(userApi.middleware)
      .concat(orderApi.middleware)
      .concat(itemsApi.middleware)
      .concat(salesOrdApi.middleware),
});
