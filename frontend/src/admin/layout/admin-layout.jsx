import { Suspense, useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LogOut, Menu, X } from "lucide-react";
import { toast } from "react-toastify";
import frontend_paths from "@/config/frontend-route-paths";
import { LogoutUser, sessionExpired } from "@/store/auth";
import { LoadingBlock } from "@/admin/components/ui";
import Sidebar from "./sidebar";
import SEO from "@/components/SEO";
import { trackLogout } from "@/utils/gtm";

const AdminLayout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // The axios interceptor cannot dispatch to the store (it runs outside the
  // component tree), so it fires a window event instead and this listens for it.
  // That keeps the interceptor free of React and Redux imports.
  useEffect(() => {
    const handleExpiry = () => {
      dispatch(sessionExpired());
      toast.info("Your session has expired. Please sign in again.");
      navigate(frontend_paths.LOGIN, { replace: true });
    };

    window.addEventListener("auth:session-expired", handleExpiry);
    return () => window.removeEventListener("auth:session-expired", handleExpiry);
  }, [dispatch, navigate]);

  const handleLogout = async () => {
    await dispatch(LogoutUser());
    trackLogout();
    toast.success("Signed out");
    navigate(frontend_paths.LOGIN, { replace: true });
  };

  return (
    <>
      {/* The admin panel must never appear in a search result. */}
      <SEO title="Admin" description="DTSS admin panel." robots="noindex, nofollow" noJsonLd />
      <div className="min-h-screen bg-neutral-50 text-ink">
        {/* mobile overlay — tapping outside closes the drawer */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-ink/40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
            aria-hidden="true"
          />
        )}

        <Sidebar isOpen={isSidebarOpen} onNavigate={() => setIsSidebarOpen(false)} />

        <div className="lg:pl-64">
          <header className="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-ink/10 bg-white px-4 md:px-6">
            <button
              type="button"
              onClick={() => setIsSidebarOpen((open) => !open)}
              className="cursor-pointer rounded-md p-2 transition-colors hover:bg-neutral-100 lg:hidden"
              aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
            >
              {isSidebarOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>

            <div className="ml-auto flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm font-semibold leading-tight">{user?.name}</p>
                <p className="text-xs text-ink/50 capitalize">
                  {String(user?.role || "").replace(/_/g, " ")}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="flex cursor-pointer items-center gap-2 rounded-md border border-ink/15 px-3 py-2 text-sm font-semibold transition-colors hover:border-ink"
              >
                <LogOut className="size-4" />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </div>
          </header>

          <main className="p-4 md:p-6 lg:p-8">
            <Suspense fallback={<LoadingBlock />}>
              <Outlet />
            </Suspense>
          </main>
        </div>
      </div>
    </>
  );
};

export default AdminLayout;
