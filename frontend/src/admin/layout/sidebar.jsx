import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Briefcase,
  FileText,
  FolderOpen,
  Image as ImageIcon,
  Images,
  LayoutDashboard,
  Mail,
  Newspaper,
  Trophy,
  UserCog,
  Users,
} from "lucide-react";
import Logo from "@/components/layout/logo";
import frontend_paths from "@/config/frontend-route-paths";
import { cn } from "@/lib/utils";

// Navigation is grouped by what the user is doing, not by which table the data
// lives in — "Enquiries" and "Applications" belong together because both are
// things people sent us, even though they are different endpoints.
//
// `roles` restricts an item. Omitted means everyone signed in can see it.
// This mirrors the backend's authorize() rules; the server is still the
// enforcer — hiding a link is convenience, not security.
const NAV_GROUPS = [
  {
    label: null,
    items: [{ to: frontend_paths.ADMIN_DASHBOARD, label: "Dashboard", icon: LayoutDashboard, end: true }],
  },
  {
    label: "Received",
    items: [
      { to: frontend_paths.ADMIN_ENQUIRIES, label: "Enquiries", icon: Mail },
      { to: frontend_paths.ADMIN_APPLICATIONS, label: "Applications", icon: Briefcase },
      { to: frontend_paths.ADMIN_REPORT_LEADS, label: "Report downloads", icon: FileText },
    ],
  },
  {
    label: "Content",
    items: [
      { to: frontend_paths.ADMIN_BLOGS, label: "Blogs", icon: Newspaper },
      { to: frontend_paths.ADMIN_CASE_STUDIES, label: "Case studies", icon: Trophy },
      { to: frontend_paths.ADMIN_JOB_OPENINGS, label: "Job openings", icon: Users },
      { to: frontend_paths.ADMIN_GALLERY, label: "Gallery", icon: Images },
      { to: frontend_paths.ADMIN_SAMPARK, label: "Sampark", icon: Newspaper },
      { to: frontend_paths.ADMIN_DOCUMENTS, label: "Documents", icon: FolderOpen },
    ],
  },
  {
    label: "Settings",
    items: [
      { to: frontend_paths.ADMIN_SITE_IMAGES, label: "Site images", icon: ImageIcon },
      { to: frontend_paths.ADMIN_USERS, label: "Users", icon: UserCog, roles: ["admin", "super_admin"] },
    ],
  },
];

const Sidebar = ({ isOpen, onNavigate }) => {
  const { user } = useSelector((state) => state.auth);
  const role = user?.role;

  const canSee = (item) => !item.roles || item.roles.includes(role);

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-ink/10 bg-white transition-transform duration-200 lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}
    >
      <div className="flex h-16 shrink-0 items-center border-b border-ink/10 px-5">
        <Logo />
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5">
        {NAV_GROUPS.map((group, index) => {
          const items = group.items.filter(canSee);
          // a group whose every item is role-restricted away should not leave a
          // floating heading behind
          if (!items.length) return null;

          return (
            <div key={group.label || index} className={cn(index > 0 && "mt-6")}>
              {group.label && (
                <p className="mb-2 px-3 text-xs font-semibold tracking-[0.15em] text-ink/40 uppercase">
                  {group.label}
                </p>
              )}
              <ul className="flex flex-col gap-0.5">
                {items.map(({ to, label, icon: Icon, end }) => (
                  <li key={to}>
                    <NavLink
                      to={to}
                      end={end}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        cn(
                          "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                          isActive
                            ? "bg-brand/15 text-ink"
                            : "text-ink/70 hover:bg-neutral-100 hover:text-ink"
                        )
                      }
                    >
                      <Icon className="size-4 shrink-0" strokeWidth={1.75} />
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </nav>

      <div className="shrink-0 border-t border-ink/10 px-5 py-4">
        <a
          href={frontend_paths.HOME}
          className="text-xs font-medium text-ink/50 transition-colors hover:text-ink"
        >
          ← Back to website
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
