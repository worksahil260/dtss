import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { url } from "@/api";
import backend_paths from "@/config/backend-route-path";
import { getMeService, loginService, logoutService } from "@/services";
import { clearAccessToken, setAccessToken } from "@/utils/token-service";

const initialState = {
  isAuthenticated: false,
  user: null,
  // true only while the session is being restored on first load, so the app can
  // show a spinner instead of flashing the login page at a signed-in user
  isRestoring: true,
  isLoading: false,
  error: null,
};

export const LoginUser = createAsyncThunk("auth/login", async (formData, { rejectWithValue }) => {
  try {
    return await loginService(formData);
  } catch (error) {
    return rejectWithValue(error.response?.data ?? { message: "Something went wrong" });
  }
});

export const LogoutUser = createAsyncThunk("auth/logout", async () => {
  try {
    await logoutService();
  } catch {
    // The server call clears the refresh cookie, but if it fails we still want
    // the local session gone — a user who clicks "log out" must end up logged
    // out regardless of what the network did.
  }
  return true;
});

// Restores the session after a page reload.
//
// The access token lives in memory only, so it is gone after a refresh. The
// httpOnly refresh cookie survives, so we ask for a new access token, then
// fetch the user. If the cookie is missing or revoked this fails quietly and
// the user simply sees the login page.
export const RestoreSession = createAsyncThunk(
  "auth/restore",
  async (_, { rejectWithValue }) => {
    try {
      // plain axios, not the instance: the instance's 401 interceptor would try
      // to refresh a refresh call and recurse
      const response = await axios.post(
        `${url}${backend_paths.auth.refresh}`,
        {},
        { withCredentials: true }
      );

      const accessToken = response?.data?.data?.accessToken;
      if (!accessToken) throw new Error("No access token");

      setAccessToken(accessToken);

      const { user } = await getMeService();
      return { user, accessToken };
    } catch (error) {
      clearAccessToken();
      return rejectWithValue(error?.response?.data ?? { message: "No active session" });
    }
  }
);

const clearSession = (state) => {
  state.isAuthenticated = false;
  state.user = null;
  state.isLoading = false;
  clearAccessToken();
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearCredendials: clearSession,
    // called by the axios interceptor's session-expired event
    sessionExpired: (state) => {
      clearSession(state);
      state.error = "Your session has expired. Please sign in again.";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(LoginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(LoginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload?.user ?? null;
        setAccessToken(action.payload?.accessToken);
      })
      .addCase(LoginUser.rejected, (state, action) => {
        clearSession(state);
        state.error = action.payload?.message ?? "Unable to sign in";
      })

      .addCase(LogoutUser.fulfilled, (state) => {
        clearSession(state);
        state.error = null;
      })

      .addCase(RestoreSession.pending, (state) => {
        state.isRestoring = true;
      })
      .addCase(RestoreSession.fulfilled, (state, action) => {
        state.isRestoring = false;
        state.isAuthenticated = true;
        state.user = action.payload?.user ?? null;
      })
      .addCase(RestoreSession.rejected, (state) => {
        state.isRestoring = false;
        clearSession(state);
      });
  },
});

export const { clearCredendials, sessionExpired } = authSlice.actions;
export default authSlice.reducer;
