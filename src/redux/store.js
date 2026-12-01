import { combineReducers, configureStore } from "@reduxjs/toolkit";
import registerReducer from "./slices/auth/register.slice.js";
import loginReducer from "./slices/auth/login.slice.js";
import reportsReducer from "./slices/report/report.slice.js";

import {
  FLUSH,
  PAUSE,
  PERSIST,
  persistReducer,
  persistStore,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";

const storage = {
  getItem: (key) => Promise.resolve(window.localStorage.getItem(key)),
  setItem: (key, value) =>
    Promise.resolve(window.localStorage.setItem(key, value)),
  removeItem: (key) => Promise.resolve(window.localStorage.removeItem(key)),
};

const accountsPersistConfig = {
  key: "accounts",
  storage,
};

const accountsPersistedReducer = persistReducer(
  accountsPersistConfig,
  registerReducer,
);

const userLoginPersistConfig = {
  key: "userLogin",
  storage,
};

const userLoginPersistedReducer = persistReducer(
  userLoginPersistConfig,
  loginReducer,
);

const reportsPersistConfig = {
  key: "reports",
  storage,
};

const reportsPersistedReducer = persistReducer(
  reportsPersistConfig,
  reportsReducer,
);

const rootReducer = combineReducers({
  accounts: accountsPersistedReducer,
  userLogin: userLoginPersistedReducer,
  reports: reportsPersistedReducer,
});

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [REGISTER, FLUSH, PAUSE, PERSIST, PURGE, REHYDRATE],
      },
    });
  },
});

export const persistor = persistStore(store);
export default store;
