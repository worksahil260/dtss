import { lazy } from "react";
import SiteLayout from "../layouts/site-layout";
import frontend_paths from "../config/frontend-route-paths";

const HomePage = lazy(() => import("../pages/home"));
const AboutPage = lazy(() => import("../pages/about"));
const SisGroupPage = lazy(() => import("../pages/sis-group"));
const IndustriesPage = lazy(() => import("../pages/industries"));
const IndustryPage = lazy(() => import("../pages/industry"));
const ServicesPage = lazy(() => import("../pages/services"));
const ServicePage = lazy(() => import("../pages/service"));
const IfmIndexPage = lazy(() => import("../pages/ifm-index"));
const IfmPage = lazy(() => import("../pages/ifm"));
const CaseStudiesPage = lazy(() => import("../pages/case-studies"));
const CaseStudyPage = lazy(() => import("../pages/case-study"));
const BlogsPage = lazy(() => import("../pages/blogs"));
const BlogPage = lazy(() => import("../pages/blog"));
const LocationsPage = lazy(() => import("../pages/locations"));
const LocationPage = lazy(() => import("../pages/location"));
const GalleryPage = lazy(() => import("../pages/gallery"));
const SamparkPage = lazy(() => import("../pages/sampark"));
const CareersPage = lazy(() => import("../pages/careers"));
const ResumeUploadPage = lazy(() => import("../pages/resume-upload"));
const ContactPage = lazy(() => import("../pages/contact"));
const LegalPage = lazy(() => import("../pages/legal"));
const NotFoundPage = lazy(() => import("../pages/not-found"));

// marketing site pages — no auth required
const publicRoutes = {
  element: <SiteLayout />,
  children: [
    { index: true, element: <HomePage /> },

    { path: frontend_paths.ABOUT, element: <AboutPage /> },
    { path: frontend_paths.SIS_GROUP, element: <SisGroupPage /> },

    { path: frontend_paths.INDUSTRIES, element: <IndustriesPage /> },
    { path: frontend_paths.INDUSTRY, element: <IndustryPage /> },

    { path: frontend_paths.SERVICES, element: <ServicesPage /> },
    { path: frontend_paths.SERVICE, element: <ServicePage /> },

    { path: frontend_paths.IFM, element: <IfmIndexPage /> },
    { path: frontend_paths.IFM_PAGE, element: <IfmPage /> },

    { path: frontend_paths.CASE_STUDIES, element: <CaseStudiesPage /> },
    { path: frontend_paths.CASE_STUDY, element: <CaseStudyPage /> },
    { path: frontend_paths.BLOGS, element: <BlogsPage /> },
    { path: frontend_paths.BLOG, element: <BlogPage /> },

    { path: frontend_paths.GALLERY, element: <GalleryPage /> },
    { path: frontend_paths.SAMPARK, element: <SamparkPage /> },

    { path: frontend_paths.CAREERS, element: <CareersPage /> },
    { path: frontend_paths.RESUME_UPLOAD, element: <ResumeUploadPage /> },

    { path: frontend_paths.LOCATIONS, element: <LocationsPage /> },
    { path: frontend_paths.LOCATION, element: <LocationPage /> },

    { path: frontend_paths.CONTACT, element: <ContactPage /> },

    { path: frontend_paths.PRIVACY_POLICY, element: <LegalPage type="privacy" /> },
    { path: frontend_paths.COOKIE_POLICY, element: <LegalPage type="cookie" /> },

    { path: "*", element: <NotFoundPage /> },
  ],
};

export default publicRoutes;
