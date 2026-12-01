import AboutSection from "@/components/home/about-section";
import CareersSection from "@/components/home/careers-section";
import CaseStudiesSection from "@/components/home/case-studies-section";
import ClientsSection from "@/components/home/clients-section";
import CommercialModelsSection from "@/components/home/commercial-models-section";
import ContactSection from "@/components/home/contact-section";
import FaqSection from "@/components/home/faq-section";
import GroupSection from "@/components/home/group-section";
import HeroSection from "@/components/home/hero-section";
import IndustriesSection from "@/components/home/industries-section";
import NumbersSection from "@/components/home/numbers-section";
import OutcomesSection from "@/components/home/outcomes-section";
import ProgrammesSection from "@/components/home/programmes-section";
import ResourcesSection from "@/components/home/resources-section";
import ServicesSection from "@/components/home/services-section";
import TechnologySection from "@/components/home/technology-section";
import TestimonialsSection from "@/components/home/testimonials-section";
import WhyDtssSection from "@/components/home/why-dtss-section";

const Home = () => {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <OutcomesSection />
      <NumbersSection />
      <IndustriesSection />
      <ServicesSection />
      <ProgrammesSection />
      <TechnologySection />
      <WhyDtssSection />
      <TestimonialsSection />
      <CaseStudiesSection />
      <ClientsSection />
      <CommercialModelsSection />
      <FaqSection />
      <GroupSection />
      <ResourcesSection />
      <CareersSection />
      <ContactSection />
    </>
  );
};

export default Home;
