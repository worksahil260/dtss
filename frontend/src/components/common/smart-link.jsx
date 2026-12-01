import { Link } from "react-router-dom";

const isInternalRoute = (href = "") => href.startsWith("/");

// renders a router <Link> for internal routes and a plain <a> for hashes / external urls
const SmartLink = ({ href = "#", children, ...props }) => {
  if (isInternalRoute(href)) {
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    );
  }

  const isExternal = /^https?:\/\//.test(href);

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noreferrer" : undefined}
      {...props}
    >
      {children}
    </a>
  );
};

export default SmartLink;
