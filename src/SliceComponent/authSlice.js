import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: JSON.parse(localStorage.getItem("users")) || [],
  currentUser: JSON.parse(localStorage.getItem("currentUser")) || null,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    singup: (state, action) => {
      const { email } = action.payload;

      // check only email
      const existingUser = state.users.find((user) => user.email === email);

      if (existingUser) {
        state.error = "User already exists!";
      } else {
        state.users.push(action.payload);
        state.error = null;

        // Save all users
        localStorage.setItem("users", JSON.stringify(state.users));
      }
    },

    login: (state, action) => {
      const { email, password } = action.payload;

      const user = state.users.find(
        (u) => u.email === email && u.password === password
      );

      if (user) {
        state.currentUser = user;
        state.error = null;
        localStorage.setItem("currentUser", JSON.stringify(user));
      } else {
        state.error = "Invalid email or password!";
      }
    },

    logout: (state) => {
      state.currentUser = null;
      localStorage.removeItem("currentUser");
    },
  },
});

export const { singup, login, logout } = authSlice.actions;
export default authSlice.reducer;
