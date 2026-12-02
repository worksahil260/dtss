import axios from "axios";
import backend_paths from "@/config/backend-route-path";
import { clearAccessToken, getAccessToken, setAccessToken } from "@/utils/token-service";

// The API base. Set VITE_API_URL in .env to point at a deployed backend; the
// fallback is the local dev server.
//
// Note the /dtss/api prefix — it must match API_PREFIX in the backend's .env,
// which also derives the refresh cookie's path. If the two disagree the browser
// will not send the refresh cookie and every session dies after 15 minutes.
export const url = import.meta.env.VITE_API_URL || "http://localhost:3000/dtss/api/v1";

const axiosInstance = axios.create({
  baseURL: url,
  // required so the browser sends the httpOnly refresh cookie on /auth/refresh
  withCredentials: true,
});

// ---------- request: attach the access token ----------
axiosInstance.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ---------- response: refresh once on 401, then retry ----------
//
// When several requests 401 at the same time (a dashboard firing four calls on
// mount, say), we must refresh ONCE and have the others wait for that result.
// Without this guard each would start its own refresh, and because the backend
// rotates refresh tokens, the first success invalidates the rest — logging the
// user out mid-session.
let refreshPromise = null;

const refreshAccessToken = async () => {
  if (!refreshPromise) {
    refreshPromise = axios
      .post(`${url}${backend_paths.auth.refresh}`, {}, { withCredentials: true })
      .then((response) => {
        const token = response?.data?.data?.accessToken;
        if (!token) throw new Error("No access token in refresh response");
        setAccessToken(token);
        return token;
      })
      .finally(() => {
        // cleared either way, so a later 401 can refresh again
        refreshPromise = null;
      });
  }
  return refreshPromise;
};

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    // Only a 401 is worth refreshing. A 403 means the user is known but not
    // permitted — refreshing would loop forever on a perfectly valid token.
    const shouldRefresh =
      status === 401 &&
      originalRequest &&
      !originalRequest._retry &&
      // never try to refresh the refresh call itself
      !originalRequest.url?.includes(backend_paths.auth.refresh) &&
      !originalRequest.url?.includes(backend_paths.auth.login);

    if (!shouldRefresh) return Promise.reject(error);

    originalRequest._retry = true;

    try {
      const token = await refreshAccessToken();
      originalRequest.headers.Authorization = `Bearer ${token}`;
      return axiosInstance(originalRequest);
    } catch (refreshError) {
      // the refresh token is gone or revoked — the session is genuinely over
      clearAccessToken();
      // dispatched rather than redirecting here, so the app decides what to do;
      // the listener lives in the admin layout
      window.dispatchEvent(new CustomEvent("auth:session-expired"));
      return Promise.reject(refreshError);
    }
  }
);

export default axiosInstance;
