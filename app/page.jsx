import Hero from "@/components/home/Hero";
import StatsBar from "@/components/home/StatsBar";
import ServicesPreview from "@/components/home/ServicesPreview";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import ProcessSteps from "@/components/home/ProcessSteps";
import Testimonials from "@/components/home/Testimonials";
import CtaBand from "@/components/home/CtaBand";

export const metadata = {
  title: "Kiln Digital — Admin panels & internal software studio",
  description:
    "Kiln Digital designs and builds admin panels, dashboards and internal tools for growing teams.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <ServicesPreview />
      <FeaturedProjects />
      <ProcessSteps />
      <Testimonials />
      <CtaBand />
    </>
  );
}
