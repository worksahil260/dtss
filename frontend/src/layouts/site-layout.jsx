import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import TopBar from "@/components/layout/top-bar";
import ScrollToTop from "@/components/common/scroll-to-top";
import LoadingSpinner from "@/utils/global-loader";
import SEO from "@/components/SEO";

// public marketing site layout
const SiteLayout = () => {
  return (
    <>
      {/* Resolves from the current route, so all 45 public pages get their own
          title, description and social card without any page passing a prop.
          Deliberately OUTSIDE the Suspense boundary below: the head should be
          correct while the page chunk is still loading, not after. */}
      <SEO />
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
