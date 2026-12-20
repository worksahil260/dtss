import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { LoadingBlock } from "@/admin/components/ui";
import SEO from "@/components/SEO";
import usePageViewTracking from "@/hooks/use-page-view-tracking";

const AuthLayout = () => {
  usePageViewTracking();

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 p-4">
      <SEO />
      <Suspense fallback={<LoadingBlock />}>
        <Outlet />
      </Suspense>
    </div>
  );
};

export default AuthLayout;
