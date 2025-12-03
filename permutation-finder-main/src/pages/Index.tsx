import Hero from "@/components/Hero";
import PromptPlayground from "@/components/PromptPlayground";
import TipsSection from "@/components/TipsSection";
import TemplatesSection from "@/components/TemplatesSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <TipsSection />
      <PromptPlayground />
      <TemplatesSection />
      <Footer />
    </main>
  );
};

export default Index;
