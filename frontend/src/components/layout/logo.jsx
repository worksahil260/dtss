import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { siteInfo } from "@/config/site-data";
import frontend_paths from "@/config/frontend-route-paths";
import dtssImage from "@/utils/dtss-image";

const logoDark = dtssImage("img/logo.png");
const logoFooter = dtssImage("img/footer-logo.jpg");

// dtss wordmark from dtss.in; the footer variant sits on a white card so it reads on dark backgrounds
const Logo = ({ light = false, className }) => {
  return (
    <Link to={frontend_paths.HOME} aria-label={`${siteInfo.name} home`} className={cn("inline-flex items-center", className)}>
      {light ? (
        <span className="inline-flex rounded-lg bg-white p-2">
          <img src={logoFooter} alt={siteInfo.name} className="h-12 w-auto" />
        </span>
      ) : (
        <img src={logoDark} alt={`${siteInfo.name} — Transforming services to solutions`} className="h-9 w-auto md:h-10" />
      )}
    </Link>
  );
};

export default Logo;
