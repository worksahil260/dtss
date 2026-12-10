import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { LoadingBlock } from "@/admin/components/ui";
import SEO from "@/components/SEO";

const AuthLayout = () => (
  <div className="flex min-h-screen items-center justify-center bg-neutral-50 p-4">
    <SEO />
    <Suspense fallback={<LoadingBlock />}>
      <Outlet />
    </Suspense>
  </div>
);

export default AuthLayout;
