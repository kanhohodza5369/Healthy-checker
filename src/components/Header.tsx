import { Button } from "@/components/ui/button";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Logged out",
      description: "You've been successfully logged out.",
    });
    navigate("/auth");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <nav className="container">
        <div className="flex items-center justify-between h-16">
          <div className="cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            <span className="text-xl font-bold">HealthCare AI</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-sm font-medium text-foreground hover:text-primary transition-smooth"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("health-assistant")}
              className="text-sm font-medium text-foreground hover:text-primary transition-smooth"
            >
              AI Assistant
            </button>
            <button
              onClick={() => scrollToSection("symptom-checker")}
              className="text-sm font-medium text-foreground hover:text-primary transition-smooth"
            >
              Symptom Checker
            </button>
            <Button variant="hero" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="text-2xl">☰</span>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              <button
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                  setMobileMenuOpen(false);
                }}
                className="text-sm font-medium text-foreground hover:text-primary transition-smooth text-left"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("health-assistant")}
                className="text-sm font-medium text-foreground hover:text-primary transition-smooth text-left"
              >
                AI Assistant
              </button>
              <button
                onClick={() => scrollToSection("symptom-checker")}
                className="text-sm font-medium text-foreground hover:text-primary transition-smooth text-left"
              >
                Symptom Checker
              </button>
              <Button variant="hero" size="sm" className="w-full" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
