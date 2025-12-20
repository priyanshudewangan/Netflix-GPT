import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: null,
    authChecked: false,
  },
  reducers: {
    addUser: (state, action) => {
      state.user = action.payload;
      state.authChecked = true;
    },
    removeUser: (state) => {
      state.user = null;
      state.authChecked = true;
    },
  },
});

export const { addUser, removeUser } = userSlice.actions;
export default userSlice.reducer;