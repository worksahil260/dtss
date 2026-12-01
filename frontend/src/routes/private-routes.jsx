import AuthGuard from "../guards/auth-guards";
import MainLayout from "../layouts/main-layout";

// authenticated pages go here (e.g. client dashboard) — none yet
const privateRoutes = {
  element: <AuthGuard />,
  children: [
    {
      element: <MainLayout />,
      children: [],
    },
  ],
};

export default privateRoutes;
