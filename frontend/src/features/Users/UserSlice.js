import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { RegisterUser, verifyOTP } from "./UserService.js";

// ✅ Safe parse
const savedUser = localStorage.getItem("user");
const initialUser =
  savedUser && savedUser !== "undefined" ? JSON.parse(savedUser) : null;

const initialState = {
  user: initialUser,
  userLoading: false,
  userSuccess: false,
  userError: false,
  userMessage: "",
};

// Register User Thunk
export const RegisterUserData = createAsyncThunk(
  "user/register",
  async (userData, thunkAPI) => {
    try {
      return await RegisterUser(userData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Verify OTP Thunk
export const verifyuserOTP = createAsyncThunk(
  "user/verify-otp",
  async (otpData, thunkAPI) => {
    try {
      return await verifyOTP(otpData);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    userReset: (state) => {
      state.userLoading = false;
      state.userSuccess = false;
      state.userError = false;
      state.userMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(RegisterUserData.pending, (state) => {
        state.userLoading = true;
      })
      .addCase(RegisterUserData.fulfilled, (state, action) => {
        state.userLoading = false;
        state.userSuccess = true;
        state.user = action.payload.newUser; // ✅ backend returns { newUser }
        localStorage.setItem("user", JSON.stringify(action.payload.newUser));
      })
      .addCase(RegisterUserData.rejected, (state, action) => {
        state.userLoading = false;
        state.userError = true;
        state.userMessage = action.payload;
      })

      // Verify OTP
      .addCase(verifyuserOTP.pending, (state) => {
        state.userLoading = true;
      })
      .addCase(verifyuserOTP.fulfilled, (state, action) => {
        state.userLoading = false;
        state.userSuccess = true;
        state.user = action.payload.user; // ✅ backend returns { message, user }
        localStorage.setItem("user", JSON.stringify(action.payload.user));
      })
      .addCase(verifyuserOTP.rejected, (state, action) => {
        state.userLoading = false;
        state.userError = true;
        state.userMessage = action.payload;
      });
  },
});

export const { userReset } = userSlice.actions;
export default userSlice.reducer;
