import { Navigate, useParams } from "react-router-dom";
import BlockRenderer from "@/components/blocks/block-renderer";
import CardsBlock from "@/components/blocks/cards-block";
import CtaBand from "@/components/common/cta-band";
import PageHero from "@/components/common/page-hero";
import frontend_paths, { ifmPath } from "@/config/frontend-route-paths";
import { getIfmPage, ifmPages } from "@/config/ifm-data";

const IfmPage = () => {
  const { slug } = useParams();
  const page = getIfmPage(slug);

  if (!page) return <Navigate to={frontend_paths.IFM} replace />;

  const related = ifmPages.filter((item) => item.slug !== slug);

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.subcopy}
        breadcrumbs={[{ label: "IFM 2.0", href: frontend_paths.IFM }, { label: page.name }]}
        image={page.banner}
        imageAlt={page.name}
      />

      <BlockRenderer blocks={page.blocks} />

      <CardsBlock
        eyebrow="IFM 2.0"
        title="More from IFM 2.0."
        items={related.map((item) => ({
          title: item.name,
          description: item.description,
          href: ifmPath(item.slug),
        }))}
        columns={3}
        className="border-t border-ink/10"
      />

      <CtaBand {...(page.closing || {})} />
    </>
  );
};

export default IfmPage;
