import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-clean.jpg";
import aboutAiImage from "@/assets/about-ai.jpg";
import about247Image from "@/assets/about-247.jpg";
import aboutPersonalizedImage from "@/assets/about-personalized.jpg";
import aboutSecureImage from "@/assets/about-secure.jpg";
import whyInstantImage from "@/assets/why-instant.jpg";
import whyEasyImage from "@/assets/why-easy.jpg";
import whyComprehensiveImage from "@/assets/why-comprehensive.jpg";
import whyTrustedImage from "@/assets/why-trusted.jpg";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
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
                onClick={() => scrollToSection("about")}
                className="text-sm font-medium text-foreground hover:text-primary transition-smooth"
              >
                About
              </button>
              <Button variant="hero" size="sm" onClick={() => navigate("/auth")}>
                Get Started
              </Button>
            </div>

            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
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
                  onClick={() => scrollToSection("about")}
                  className="text-sm font-medium text-foreground hover:text-primary transition-smooth text-left"
                >
                  About
                </button>
                <Button variant="hero" size="sm" className="w-full" onClick={() => navigate("/auth")}>
                  Get Started
                </Button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Healthcare professionals"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container relative z-10 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-white">
              Your Personal
              <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Health Companion
              </span>
            </h1>

            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
              Get instant health insights, symptom analysis, and personalized wellness guidance.
              Your 24/7 AI health assistant is here to help you understand your wellbeing better.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                variant="hero"
                size="lg"
                onClick={() => navigate("/auth")}
              >
                Get Started Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("about")}
                className="bg-white/10 text-white border-white/20 hover:bg-white/20"
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/20 max-w-2xl mx-auto">
              <div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">24/7</div>
                <div className="text-sm text-white/80">Available</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">AI</div>
                <div className="text-sm text-white/80">Powered</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">Instant</div>
                <div className="text-sm text-white/80">Response</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              About <span className="bg-gradient-hero bg-clip-text text-transparent">Our Platform</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover how our AI-powered healthcare platform transforms the way you manage your health
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="overflow-hidden shadow-soft hover:shadow-medium transition-smooth border border-border">
              <div className="aspect-square overflow-hidden">
                <img src={aboutAiImage} alt="AI Technology" className="w-full h-full object-cover" />
              </div>
              <CardHeader>
                <CardTitle>AI Technology</CardTitle>
                <CardDescription>
                  Advanced artificial intelligence analyzes your health data and provides personalized insights
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden shadow-soft hover:shadow-medium transition-smooth border border-border">
              <div className="aspect-square overflow-hidden">
                <img src={about247Image} alt="24/7 Availability" className="w-full h-full object-cover" />
              </div>
              <CardHeader>
                <CardTitle>24/7 Availability</CardTitle>
                <CardDescription>
                  Access your health assistant anytime, anywhere. We're always here when you need us
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden shadow-soft hover:shadow-medium transition-smooth border border-border">
              <div className="aspect-square overflow-hidden">
                <img src={aboutPersonalizedImage} alt="Personalized Care" className="w-full h-full object-cover" />
              </div>
              <CardHeader>
                <CardTitle>Personalized Care</CardTitle>
                <CardDescription>
                  Tailored health recommendations based on your unique health profile and history
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden shadow-soft hover:shadow-medium transition-smooth border border-border">
              <div className="aspect-square overflow-hidden">
                <img src={aboutSecureImage} alt="Secure & Private" className="w-full h-full object-cover" />
              </div>
              <CardHeader>
                <CardTitle>Secure & Private</CardTitle>
                <CardDescription>
                  Your health data is protected with enterprise-grade encryption and security measures
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 md:py-32 bg-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Why Choose <span className="bg-gradient-hero bg-clip-text text-transparent">Our App</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the future of healthcare with our comprehensive health management platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="overflow-hidden shadow-soft hover:shadow-medium transition-smooth border border-border">
              <div className="aspect-square overflow-hidden">
                <img src={whyInstantImage} alt="Instant Insights" className="w-full h-full object-cover" />
              </div>
              <CardHeader>
                <CardTitle>Instant Insights</CardTitle>
                <CardDescription>
                  Get immediate health analysis and recommendations powered by advanced AI algorithms
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden shadow-soft hover:shadow-medium transition-smooth border border-border">
              <div className="aspect-square overflow-hidden">
                <img src={whyEasyImage} alt="Easy to Use" className="w-full h-full object-cover" />
              </div>
              <CardHeader>
                <CardTitle>Easy to Use</CardTitle>
                <CardDescription>
                  Intuitive interface designed for everyone. No technical knowledge required
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden shadow-soft hover:shadow-medium transition-smooth border border-border">
              <div className="aspect-square overflow-hidden">
                <img src={whyComprehensiveImage} alt="Comprehensive Tracking" className="w-full h-full object-cover" />
              </div>
              <CardHeader>
                <CardTitle>Comprehensive</CardTitle>
                <CardDescription>
                  Track everything from symptoms to mood, blood pressure to daily health habits
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden shadow-soft hover:shadow-medium transition-smooth border border-border">
              <div className="aspect-square overflow-hidden">
                <img src={whyTrustedImage} alt="Trusted by Experts" className="w-full h-full object-cover" />
              </div>
              <CardHeader>
                <CardTitle>Trusted by Experts</CardTitle>
                <CardDescription>
                  Developed with input from healthcare professionals and validated by medical experts
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-card">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2">
              <div className="mb-4">
                <span className="text-xl font-bold">HealthCare AI</span>
              </div>
              <p className="text-muted-foreground mb-4">
                Your trusted AI-powered health companion. Available 24/7 to help you manage your health and wellbeing.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-muted-foreground hover:text-primary transition-smooth">
                    Home
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("about")} className="text-muted-foreground hover:text-primary transition-smooth">
                    About
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Get Started</h3>
              <Button variant="outline" size="sm" onClick={() => navigate("/auth")}>
                Sign Up Now
              </Button>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>© 2025 HealthCare AI. For informational purposes only. Not medical advice.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
