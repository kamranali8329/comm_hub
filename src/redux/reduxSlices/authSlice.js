import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: JSON.parse(localStorage.getItem("user")) || null,
  token: localStorage.getItem("token") || null,
  error: null,
  message: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
   
    setCredentials: (state, action) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;

      localStorage.setItem("user", JSON.stringify(user));
      localStorage.setItem("token", token);
    },
    
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.error = null;
      state.message = null;

      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },

    // ✅ Error set / clear
    setError: (state, action) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },

    // ✅ Message set / clear
    setMessage: (state, action) => {
      state.message = action.payload;
    },
    clearMessage: (state) => {
      state.message = null;
    },

    // ✅ NEW: Profile update
    updateProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      localStorage.setItem("user", JSON.stringify(state.user));
    },
  },
});

export const {
  setCredentials,
  logout,
  setError,
  clearError,
  setMessage,
  clearMessage,
  updateProfile, // ✅ export bhi karna zaroori hai
} = authSlice.actions;

export default authSlice.reducer;
