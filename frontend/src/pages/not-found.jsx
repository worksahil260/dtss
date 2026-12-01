import Container from "@/components/common/container";
import CtaButton from "@/components/common/cta-button";
import frontend_paths from "@/config/frontend-route-paths";

const NotFoundPage = () => {
  return (
    <section className="bg-ink py-24 text-white md:py-32">
      <Container className="animate-in fade-in slide-in-from-bottom-4 max-w-2xl text-center duration-700">
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase text-brand">404</p>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">This page has moved or never existed.</h1>
        <p className="mt-6 text-base leading-relaxed text-white/70 md:text-lg">
          Try the industries, services or contact pages — or head back home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <CtaButton href={frontend_paths.HOME} label="Back to home" />
          <CtaButton href={frontend_paths.CONTACT} label="Contact us" variant="outline-light" withIcon={false} />
        </div>
      </Container>
    </section>
  );
};

export default NotFoundPage;
