// 1. Move ALL imports to the very top
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storageModule from "redux-persist/lib/storage";

import authSlice from "./auth/index"; 
const storage = storageModule.default ?? storageModule;




// 2. Now define your configuration variables
const persistConfig = {
  key: "root",
  version: 1,
  storage,
  // `auth` is deliberately NOT persisted.
  //
  // The real session lives in the httpOnly refresh cookie, which survives a
  // reload and cannot be read by JavaScript. Writing isAuthenticated to
  // localStorage as well would mean the app claims to be signed in even after
  // the cookie is revoked or expires — showing an admin UI that 401s on every
  // request. RestoreSession() asks the server instead, which is the truth.
  blacklist: ["auth"],
};

const rootReducer = combineReducers({
  auth: authSlice
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export default store;