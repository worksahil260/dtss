import CardsBlock from "./cards-block";
import CareBlock from "./care-block";
import DocumentsBlock from "./documents-block";
import DownloadBlock from "./download-block";
import FaqBlock from "./faq-block";
import FeatureRowsBlock from "./feature-rows-block";
import FeaturesBlock from "./features-block";
import IntroBlock from "./intro-block";
import ListBlock from "./list-block";
import ModelsBlock from "./models-block";
import OverviewBlock from "./overview-block";
import PillarsBlock from "./pillars-block";

const blockComponents = {
  intro: IntroBlock,
  overview: OverviewBlock,
  features: FeaturesBlock,
  "feature-rows": FeatureRowsBlock,
  list: ListBlock,
  cards: CardsBlock,
  pillars: PillarsBlock,
  models: ModelsBlock,
  care: CareBlock,
  documents: DocumentsBlock,
  download: DownloadBlock,
  faq: FaqBlock,
};

// renders an ordered list of content blocks described in config data
const BlockRenderer = ({ blocks = [] }) => {
  return blocks.map(({ type, ...block }, index) => {
    const Block = blockComponents[type];
    if (!Block) return null;
    return <Block key={`${type}-${index}`} {...block} />;
  });
};

export default BlockRenderer;
