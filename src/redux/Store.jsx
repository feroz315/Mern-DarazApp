import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./ProductSlice"
import AddtoCardReducer from "./AddtoCard";
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage' // defaults to localStorage for web


const persistConfig = {
  key: 'root',
  storage,
}

export const store = configureStore({
    reducer:{
      productReducer,
      AddtoCardReducer: persistReducer( persistConfig, AddtoCardReducer )
    }
});


export const persistor = persistStore(store);
export default store;