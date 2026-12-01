import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loggedIn: {
    email: null,
    role: null,
    password: null,
    fullname: null,
    contact: null,
    notificationPreferences: null,
    reports: null,
  },
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    addUserLogin: (prevState, { payload }) => {
      return {
        ...prevState,
        loggedIn: {
          ...prevState.loggedIn,
          email: payload.email,
          role: payload.role,
          password: payload.password,
          fullname: payload.fullname,
          contact: payload.contact,
          notificationPreferences: payload.notificationPreferences,
          reports: payload.reports,
        },
      };
    },
    userLogout: (prevState) => {
      return {
        ...prevState,
        loggedIn: {
          ...prevState.loggedIn,
          email: null,
          role: null,
          password: null,
          fullname: null,
          contact: null,
          notificationPreferences: null,
          reports: null,
        },
      };
    },
  },
});

export const { addUserLogin, userLogout } = loginSlice.actions;

export default loginSlice.reducer;
