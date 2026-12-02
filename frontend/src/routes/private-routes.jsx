import { lazy } from "react";
import AuthGuard from "@/guards/auth-guards";
import frontend_paths from "@/config/frontend-route-paths";

// Everything here is lazy-loaded, so a public visitor browsing the website
// never downloads the admin panel's JavaScript.
const AdminLayout = lazy(() => import("@/admin/layout/admin-layout"));

const Dashboard = lazy(() => import("@/admin/pages/dashboard"));
const Enquiries = lazy(() => import("@/admin/pages/enquiries"));
const Applications = lazy(() => import("@/admin/pages/applications"));
const ReportDownloads = lazy(() => import("@/admin/pages/report-downloads"));
const Users = lazy(() => import("@/admin/pages/users"));
const SiteImages = lazy(() => import("@/admin/pages/site-images"));

// Content modules export a list and a form from one file, so each needs a named
// re-export to be lazy-loaded separately.
const named = (loader, key) => lazy(() => loader().then((module) => ({ default: module[key] })));

const blogs = () => import("@/admin/pages/content/blogs");
const caseStudies = () => import("@/admin/pages/content/case-studies");
const jobOpenings = () => import("@/admin/pages/content/job-openings");
const gallery = () => import("@/admin/pages/content/gallery");
const sampark = () => import("@/admin/pages/content/sampark");
const documents = () => import("@/admin/pages/content/documents");

const BlogsList = named(blogs, "BlogsList");
const BlogForm = named(blogs, "BlogForm");
const CaseStudiesList = named(caseStudies, "CaseStudiesList");
const CaseStudyForm = named(caseStudies, "CaseStudyForm");
const JobOpeningsList = named(jobOpenings, "JobOpeningsList");
const JobOpeningForm = named(jobOpenings, "JobOpeningForm");
const GalleryList = named(gallery, "GalleryList");
const GalleryForm = named(gallery, "GalleryForm");
const SamparkList = named(sampark, "SamparkList");
const SamparkForm = named(sampark, "SamparkForm");
const DocumentsList = named(documents, "DocumentsList");
const DocumentGroupForm = named(documents, "DocumentGroupForm");

// Every content type registers the same three routes: list, create, edit.
// `:id` serves both — the form treats the literal "new" as create.
const contentRoutes = (path, List, Form) => [
  { path, element: <List /> },
  { path: `${path}/:id`, element: <Form /> },
];

const privateRoutes = {
  element: <AuthGuard />,
  children: [
    {
      element: <AdminLayout />,
      children: [
        { path: frontend_paths.ADMIN_DASHBOARD, element: <Dashboard /> },

        // received through the website
        { path: frontend_paths.ADMIN_ENQUIRIES, element: <Enquiries /> },
        { path: frontend_paths.ADMIN_APPLICATIONS, element: <Applications /> },
        { path: frontend_paths.ADMIN_REPORT_LEADS, element: <ReportDownloads /> },

        // content
        ...contentRoutes(frontend_paths.ADMIN_BLOGS, BlogsList, BlogForm),
        ...contentRoutes(frontend_paths.ADMIN_CASE_STUDIES, CaseStudiesList, CaseStudyForm),
        ...contentRoutes(frontend_paths.ADMIN_JOB_OPENINGS, JobOpeningsList, JobOpeningForm),
        ...contentRoutes(frontend_paths.ADMIN_GALLERY, GalleryList, GalleryForm),
        ...contentRoutes(frontend_paths.ADMIN_SAMPARK, SamparkList, SamparkForm),
        ...contentRoutes(frontend_paths.ADMIN_DOCUMENTS, DocumentsList, DocumentGroupForm),

        // settings
        { path: frontend_paths.ADMIN_SITE_IMAGES, element: <SiteImages /> },
        { path: frontend_paths.ADMIN_USERS, element: <Users /> },
      ],
    },
  ],
};

export default privateRoutes;
