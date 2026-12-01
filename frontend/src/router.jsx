import { createBrowserRouter } from "react-router-dom";
import routes from "./routes/index";

// the deployment path comes from vite's `base` (see vite.config.js), so the app
// works at the domain root or inside any subfolder without editing this file
const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL,
});

export default router;
