import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore } from "redux-persist";
import { RouterProvider } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import "./index.css";
import router from "./router.jsx";
import store from "./store/store.js";
import { RestoreSession } from "./store/auth";

const persistor = persistStore(store);

// Restore the admin session before the router renders.
//
// The access token is held in memory only, so a page reload loses it. The
// httpOnly refresh cookie survives, so this exchanges it for a fresh access
// token. Without this, an admin who refreshes the page is thrown back to the
// login screen even though their session is perfectly valid.
//
// It fails quietly when there is no cookie — which is the normal case for a
// public visitor, who should never notice this ran at all.
store.dispatch(RestoreSession()); 

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* No metadata provider needed: <SEO /> renders <title>/<meta>/<link>
        bare and React 19 hoists them into <head> on its own. */}
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <RouterProvider router={router} />
        <ToastContainer position="top-right" autoClose={4000} newestOnTop />
      </PersistGate>
    </Provider>
  </StrictMode>
);
