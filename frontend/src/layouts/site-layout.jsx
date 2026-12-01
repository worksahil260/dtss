import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import TopBar from "@/components/layout/top-bar";
import ScrollToTop from "@/components/common/scroll-to-top";
import LoadingSpinner from "@/utils/global-loader";

// public marketing site layout
const SiteLayout = () => {
  return (
    <>
      <ScrollToTop />
      <TopBar />
      <Navbar />
      <main>
        <Suspense fallback={<LoadingSpinner />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
};

export default SiteLayout;
