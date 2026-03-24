import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getProfileData } from "../../services/profileService";

export const fetchProfile = createAsyncThunk(
  "profile/fetchProfile",
  async (token) => {
    const data = await getProfileData(token);
    return data;
  }
);

const profileSlice = createSlice({
  name: "profile",
  initialState: {
    user: null,
    loading: false,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      });
  },
});

export default profileSlice.reducer;