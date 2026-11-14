
import { configureStore } from "@reduxjs/toolkit";
import wishlistReducer from "../features/wishlistSlice";

const store = configureStore({
  reducer: {
    wishlist: wishlistReducer
  }
});

// Save wishlist changes in LocalStorage
store.subscribe(() => {
  const wishlist = store.getState().wishlist.rooms;

  localStorage.setItem("wishlist", JSON.stringify(wishlist));
});

export default store;
