import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import frontend_paths from "@/config/frontend-route-paths";
import { LoadingBlock } from "@/admin/components/ui";

// Protects the login page: a user who is already signed in has no reason to see
// it, so they go to the dashboard instead.
const GuestGuard = () => {
  const { isAuthenticated, isRestoring } = useSelector((state) => state.auth);

  // wait for the session restore, or a returning admin sees the login form
  // flash before being redirected away from it
  if (isRestoring) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingBlock label="Checking your session" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to={frontend_paths.ADMIN_DASHBOARD} replace />;
  }

  return <Outlet />;
};

export default GuestGuard;
