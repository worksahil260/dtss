import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import frontend_paths from "@/config/frontend-route-paths";
import { LoadingBlock } from "@/admin/components/ui";

// Protects admin routes: only a signed-in user gets through.
const AuthGuard = () => {
  const { isAuthenticated, isRestoring } = useSelector((state) => state.auth);
  const location = useLocation();

  // On a page reload the access token is gone (it lives in memory only) and
  // RestoreSession is still exchanging the refresh cookie for a new one. Without
  // this wait, a signed-in admin who refreshes /admin is bounced to the login
  // screen a split second before their session comes back.
  if (isRestoring) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoadingBlock label="Restoring your session" />
      </div>
    );
  }

  if (!isAuthenticated) {
    // remember where they were headed, so login can send them back there
    // instead of dumping everyone on the dashboard
    return <Navigate to={frontend_paths.LOGIN} replace state={{ from: location }} />;
  }

  return <Outlet />;
};

export default AuthGuard;
