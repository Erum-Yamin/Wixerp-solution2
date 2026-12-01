import WebsiteDesignHero from '../components/sections/WebsiteDesignHero';
import WebsiteServices from '../components/sections/WebsiteServices';
import WebsiteProcess from '../components/sections/WebsiteProcess';
import WebsiteFooterSections from '../components/sections/WebsiteFooterSections';
import CTA from '../components/sections/CTA';

export default function CustomWebsiteDesign() {
  return (
    <div>
      <WebsiteDesignHero />
      <WebsiteServices />
      <WebsiteProcess />
      <WebsiteFooterSections />
      <CTA />
    </div>
  );
}