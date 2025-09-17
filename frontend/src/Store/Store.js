import { configureStore } from "@reduxjs/toolkit";
 import userReducer from "../features/Users/UserSlice.js"; 

export const store = configureStore({
  reducer: {
     auth: userReducer,  


  },
});
