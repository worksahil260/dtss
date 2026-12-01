import { Mail, Phone } from "lucide-react";
import Container from "@/components/common/container";
import { siteInfo } from "@/config/site-data";

const TopBar = () => {
  return (
    <div className="hidden bg-ink text-xs text-white/70 md:block">
      <Container className="flex h-9 items-center justify-between">
        <span>{siteInfo.tagline}</span>
        <div className="flex items-center gap-6">
          <a href={`tel:${siteInfo.phone}`} className="flex items-center gap-1.5 hover:text-white">
            <Phone className="size-3.5" /> {siteInfo.phone}
          </a>
          <a href={`mailto:${siteInfo.email}`} className="flex items-center gap-1.5 hover:text-white">
            <Mail className="size-3.5" /> {siteInfo.email}
          </a>
        </div>
      </Container>
    </div>
  );
};

export default TopBar;
