import { lazy } from "react";
import AuthLayout from "@/layouts/auth-layout";
import GuestGuard from "@/guards/guest-guards";
import frontend_paths from "@/config/frontend-route-paths";

const LoginPage = lazy(() => import("@/pages/auth/login"));

// There is deliberately no public registration route. Admin accounts are
// created by an administrator through the panel — a self-signup page would let
// anyone create a login for the CMS.
const authRoutes = {
  element: <GuestGuard />,
  children: [
    {
      element: <AuthLayout />,
      children: [{ path: frontend_paths.LOGIN, element: <LoginPage /> }],
    },
  ],
};

export default authRoutes;
