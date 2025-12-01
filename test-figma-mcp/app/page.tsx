import NewNavigation from "../components/NewNavigation";
import Hero from "../components/Hero";
import ServicesSection from "../components/ServicesSection";
import BlogSection from "../components/BlogSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white overflow-visible">
      <NewNavigation />
      <Hero />
      <ServicesSection />
      <BlogSection />
      <CTASection />
      <Footer />
    </div>
  );
}
