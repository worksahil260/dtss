// The access token is held in memory ONLY — never localStorage.
//
// A token in localStorage is readable by any script on the page, so one XSS bug
// hands an attacker a working session. In memory it dies with the tab, and the
// httpOnly refresh cookie restores the session on reload without ever being
// readable by JavaScript.
//
// This module deliberately contains no React and no Redux: it is imported by the
// axios interceptor, which runs outside the component tree. The previous version
// called useDispatch() here, which throws "Invalid hook call" every time a
// request 401s.

let accessToken = null;

export const setAccessToken = (token) => {
  accessToken = token || null;
};

export const getAccessToken = () => accessToken;

export const clearAccessToken = () => {
  accessToken = null;
};
