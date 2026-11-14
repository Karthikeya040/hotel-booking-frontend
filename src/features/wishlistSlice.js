
import { createSlice } from "@reduxjs/toolkit";

// Get wishlist data from LocalStorage
function getSavedWishlist() {
  try {
    const savedWishlist = localStorage.getItem("wishlist");

    return savedWishlist ? JSON.parse(savedWishlist) : [];
  } catch (error) {
    return [];
  }
}

const wishlistSlice = createSlice({
  name: "wishlist",

  initialState: {
    rooms: getSavedWishlist()
  },

  reducers: {
    addToWishlist: (state, action) => {
      const roomExists = state.rooms.find(
        (room) => room.id === action.payload.id
      );

      if (!roomExists) {
        state.rooms.push(action.payload);
      }
    },

    removeFromWishlist: (state, action) => {
      state.rooms = state.rooms.filter(
        (room) => room.id !== action.payload
      );
    }
  }
});

export const { addToWishlist, removeFromWishlist } =
  wishlistSlice.actions;

export default wishlistSlice.reducer;
