import { useEffect, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Container from "@/components/common/container";
import CtaButton from "@/components/common/cta-button";
import SmartLink from "@/components/common/smart-link";
import { navCta, navLinks } from "@/config/site-data";
import { cn } from "@/lib/utils";
import Logo from "./logo";


// sample navbar checking

const isActivePath = (pathname, link) =>
  link.href !== "/" &&
  (pathname === link.href ||
    pathname.startsWith(`${link.href}/`) ||
    link.children?.some((child) => child.href.startsWith("/") && pathname.startsWith(child.href)));

// desktop dropdown panel for a nav item with children
const DesktopDropdown = ({ link, onNavigate }) => {
  const isWide = link.children.length > 6;

  return (
    <div className="absolute top-full left-1/2 z-50 -translate-x-1/2 pt-3">
      <div
        className={cn(
          "animate-in fade-in slide-in-from-top-2 rounded-xl border border-ink/10 bg-white p-3 shadow-[0_24px_60px_-24px_rgba(11,17,32,0.45)] duration-200",
          isWide ? "w-[640px]" : "w-80"
        )}
      >
        <div className={cn("grid gap-1", isWide && "grid-cols-2")}>
          {link.children.map((child) => (
            <SmartLink
              key={child.label}
              href={child.href}
              onClick={onNavigate}
              className="group/item flex flex-col gap-0.5 rounded-lg px-3 py-2.5 transition-colors hover:bg-neutral-50"
            >
              <span className="text-sm font-semibold text-ink group-hover/item:text-brand-dark">{child.label}</span>
              {child.description && (
                <span className="line-clamp-1 text-xs leading-relaxed text-ink/55">{child.description}</span>
              )}
            </SmartLink>
          ))}
        </div>
        {link.href && (
          <Link
            to={link.href}
            onClick={onNavigate}
            className="mt-2 flex items-center justify-between rounded-lg bg-ink px-4 py-2.5 text-xs font-semibold tracking-wide text-white uppercase transition-colors hover:bg-ink-muted"
          >
            View all {link.label.toLowerCase()}
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
    </div>
  );
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDesktop, setOpenDesktop] = useState(null);
  const [openMobile, setOpenMobile] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();

  const closeAll = () => {
    setIsMenuOpen(false);
    setOpenDesktop(null);
    setOpenMobile(null);
  };

  // close menus whenever the route changes
  useEffect(() => {
    closeAll();
  }, [pathname]);

  // add a stronger shadow once the page has scrolled
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-ink/10 bg-white/95 backdrop-blur transition-shadow",
        isScrolled && "shadow-[0_10px_30px_-20px_rgba(11,17,32,0.4)]"
      )}
    >
      <Container className="flex h-18 items-center justify-between">
        <Logo />

        {/* desktop links with hover dropdowns */}
        <nav className="hidden items-center gap-7 lg:flex" onMouseLeave={() => setOpenDesktop(null)}>
          {navLinks.map((link) => {
            const isActive = isActivePath(pathname, link);
            const hasChildren = Boolean(link.children?.length);

            return (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => hasChildren && setOpenDesktop(link.label)}
              >
                <NavLink
                  to={link.href}
                  onFocus={() => hasChildren && setOpenDesktop(link.label)}
                  className={cn(
                    "flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:text-ink",
                    isActive ? "text-ink" : "text-ink/75"
                  )}
                >
                  {link.label}
                  {hasChildren && (
                    <ChevronDown
                      className={cn(
                        "size-3.5 transition-transform duration-200",
                        openDesktop === link.label && "rotate-180"
                      )}
                    />
                  )}
                </NavLink>
                {/* active underline */}
                <span
                  className={cn(
                    "pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand transition-transform duration-300",
                    isActive ? "scale-x-100" : "scale-x-0"
                  )}
                />
                {hasChildren && openDesktop === link.label && (
                  <DesktopDropdown link={link} onNavigate={closeAll} />
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link to={navCta.secondary.href} className="text-sm font-medium text-ink/80 hover:text-ink">
            {navCta.secondary.label}
          </Link>
          <CtaButton {...navCta.primary} withIcon={false} className="h-10 px-5" />
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
          className="flex size-10 items-center justify-center rounded-md border border-ink/10 lg:hidden"
        >
          {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </Container>

      {/* mobile menu: accordion per group */}
      <div
        className={cn(
          "max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-ink/10 bg-white lg:hidden",
          !isMenuOpen && "hidden"
        )}
      >
        <Container className="flex flex-col gap-1 py-4">
          {navLinks.map((link) => {
            const hasChildren = Boolean(link.children?.length);
            const isOpen = openMobile === link.label;

            return (
              <div key={link.label} className="border-b border-ink/5 last:border-0">
                <div className="flex items-center">
                  <Link
                    to={link.href}
                    onClick={closeAll}
                    className="flex-1 rounded-md px-3 py-3 text-sm font-semibold text-ink/85"
                  >
                    {link.label}
                  </Link>
                  {hasChildren && (
                    <button
                      type="button"
                      aria-label={`Toggle ${link.label} menu`}
                      aria-expanded={isOpen}
                      onClick={() => setOpenMobile(isOpen ? null : link.label)}
                      className="flex size-10 items-center justify-center rounded-md text-ink/60"
                    >
                      <ChevronDown className={cn("size-4 transition-transform", isOpen && "rotate-180")} />
                    </button>
                  )}
                </div>
                {hasChildren && (
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows] duration-300",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-col gap-0.5 pb-3 pl-3">
                        {link.children.map((child) => (
                          <SmartLink
                            key={child.label}
                            href={child.href}
                            onClick={closeAll}
                            className="rounded-md px-3 py-2 text-sm text-ink/70 hover:bg-ink/5 hover:text-ink"
                          >
                            {child.label}
                          </SmartLink>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <Link
            to={navCta.secondary.href}
            onClick={closeAll}
            className="rounded-md px-3 py-3 text-sm font-semibold text-ink/85 hover:bg-ink/5"
          >
            {navCta.secondary.label}
          </Link>
          <CtaButton {...navCta.primary} className="mt-3" onClick={closeAll} />
        </Container>
      </div>
    </header>
  );
};

export default Navbar;
