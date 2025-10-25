import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import HealthAssistant from "@/components/HealthAssistant";
import SymptomChecker from "@/components/SymptomChecker";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <HeroSection />
        <HealthAssistant />
        <SymptomChecker />
      </main>
      <footer className="py-8 border-t border-border">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2025 HealthCare AI. For informational purposes only. Not medical advice.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
