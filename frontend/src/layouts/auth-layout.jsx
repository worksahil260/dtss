import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { LoadingBlock } from "@/admin/components/ui";

const AuthLayout = () => (
  <div className="flex min-h-screen items-center justify-center bg-neutral-50 p-4">
    <Suspense fallback={<LoadingBlock />}>
      <Outlet />
    </Suspense>
  </div>
);

export default AuthLayout;
