// Turns a failed request into one sentence a visitor can act on.
//
// THE ORDER OF THESE CHECKS IS THE WHOLE POINT. Every axios error carries a
// generic `error.message` — "Request failed with status code 400" — so reading
// that first means the server's actual message ("Email must be a valid email
// address") is never seen. The API puts its message in response.data.message;
// see the backend's ApiRes + error-handler.
//
// @param {unknown} error     whatever was thrown
// @param {string}  fallback  what to say when nothing useful came back
const getErrorMessage = (error, fallback = "Something went wrong. Please try again.") => {
  // 1. The API answered and said why. Always the most useful thing available.
  const serverMessage = error?.response?.data?.message;
  if (typeof serverMessage === "string" && serverMessage.trim()) return serverMessage;

  // 2. The request left the browser but nothing came back: API down, wrong
  //    VITE_API_URL, CORS, no network. "Request failed" tells a visitor
  //    nothing, and tells a developer the wrong thing — it reads like the
  //    server rejected the input when the server was never reached.
  if (error?.request && !error?.response) {
    return "We could not reach the server. Please check your connection and try again.";
  }

  // 3. A plain Error thrown by our own code (a size check, a missing file).
  if (typeof error?.message === "string" && error.message.trim()) return error.message;

  return fallback;
};

export default getErrorMessage;
