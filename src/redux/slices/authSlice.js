import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginAPI,userdata } from "../../services/authService";

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (form) => {
    const data = await loginAPI(form);
    return data;
  }
);

export const getUser = createAsyncThunk(
  "auth/getUser",
  async (form) => {
    const data = await userdata(form);
    return data;
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: localStorage.getItem("token") || null,
    refresh: localStorage.getItem("refresh") || null,
    isAuthenticated: !!localStorage.getItem("token"),
  },
  reducers: {
    logout: (state) => {
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
      localStorage.removeItem("refresh");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.access;
        state.isAuthenticated = true;

        localStorage.setItem("token", action.payload.access);
        localStorage.setItem("refresh", action.payload.refresh);
      })
      .addCase(loginUser.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;