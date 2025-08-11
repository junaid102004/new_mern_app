import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query/react';
import { apiSlice } from '../api/apiSlice';
import authReducer from './auth/authSlice';
import favoriteReducer from "./favourites/favouritesSlice"
import { getFavoritesFromLocalStorage } from '../../Utils/localStorage';
import cartReducer from "./cart/cartSlice.js"
import shopReducer from "./shop/shopSlice.js"
const initialFavoorites=getFavoritesFromLocalStorage()||[];


const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    auth: authReducer,
    favorites:favoriteReducer,
    cart:cartReducer,
    shop:shopReducer,
  },
  preloaderState:{
    favourites:initialFavoorites
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
  devTools: true,
});

setupListeners(store.dispatch);

export default store;
