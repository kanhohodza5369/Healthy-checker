import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Activity, Heart, Smile, Lightbulb, Home, User, Settings as SettingsIcon, LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import HealthAssistant from "@/components/HealthAssistant";
import Settings from "@/components/Settings";
import BPScanner from "@/components/BPScanner";
import MoodTracker from "@/components/MoodTracker";
import HealthTips from "@/components/HealthTips";
import dashboardBg from "@/assets/hero-medical.jpg";
import healthCheckerImg from "@/assets/health-checker-card.jpg";
import bpScannerImg from "@/assets/bp-scanner-card.jpg";
import moodTrackerImg from "@/assets/mood-tracker-card.jpg";
import healthTipsImg from "@/assets/health-tips-card.jpg";

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("home");
  const [showSettings, setShowSettings] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({
      title: "Logged out",
      description: "You've been successfully logged out.",
    });
    navigate("/auth");
  };

  const features = [
    {
      id: "health-checker",
      icon: Activity,
      title: "Health Checker",
      description: "AI-powered health analysis and insights",
      color: "text-primary",
      bgColor: "bg-primary/10",
      image: healthCheckerImg,
    },
    {
      id: "bp-scanner",
      icon: Heart,
      title: "BP Scanner",
      description: "Track and monitor your blood pressure",
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      image: bpScannerImg,
    },
    {
      id: "mood-tracker",
      icon: Smile,
      title: "Mood Tracker",
      description: "Monitor your emotional wellbeing",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      image: moodTrackerImg,
    },
    {
      id: "health-tips",
      icon: Lightbulb,
      title: "Health Tips",
      description: "Daily personalized wellness advice",
      color: "text-accent",
      bgColor: "bg-accent/10",
      image: healthTipsImg,
    },
  ];

  if (showSettings) {
    return <Settings onBack={() => setShowSettings(false)} />;
  }

  return (
    <SidebarProvider defaultOpen={true}>
      <div className="min-h-screen flex w-full">
        <DashboardSidebar activeTab={activeTab} onTabChange={setActiveTab} />
        
        <div className="flex-1 flex flex-col relative">
          {/* Background Image */}
          <div 
            className="fixed inset-0 z-0"
            style={{
              backgroundImage: `url(${dashboardBg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          >
            <div className="absolute inset-0 bg-background/95 backdrop-blur-sm" />
          </div>

          {/* Header */}
          <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border relative">
            <div className="container flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <SidebarTrigger />
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar>
                      <AvatarFallback className="bg-gradient-hero text-primary-foreground">
                        <User className="h-5 w-5" />
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={() => setShowSettings(true)}>
                    <SettingsIcon className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* Main Content */}
          <main className="container py-8 relative z-10 flex-1">
            {activeTab === "home" && (
              <>
                <div className="mb-8">
                  <h1 className="text-3xl md:text-4xl font-bold mb-2">
                    Welcome to Your <span className="bg-gradient-hero bg-clip-text text-transparent">Health Dashboard</span>
                  </h1>
                  <p className="text-muted-foreground">Track your health, get insights, and stay informed</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {features.map((feature) => {
                    const Icon = feature.icon;
                    return (
                      <Card
                        key={feature.id}
                        className="cursor-pointer hover:shadow-medium transition-smooth border border-border overflow-hidden group"
                        onClick={() => setActiveTab(feature.id)}
                      >
                        <div className="relative h-48 overflow-hidden">
                          <img 
                            src={feature.image} 
                            alt={feature.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <CardHeader>
                          <CardTitle>{feature.title}</CardTitle>
                          <CardDescription>{feature.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Button variant="outline" size="sm">
                            Open →
                          </Button>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </>
            )}

            {activeTab === "health-checker" && (
              <div>
                <Button variant="ghost" onClick={() => setActiveTab("home")} className="mb-4">
                  ← Back to Dashboard
                </Button>
                <HealthAssistant />
              </div>
            )}

            {activeTab === "bp-scanner" && (
              <div>
                <Button variant="ghost" onClick={() => setActiveTab("home")} className="mb-4">
                  ← Back to Dashboard
                </Button>
                <BPScanner />
              </div>
            )}

            {activeTab === "mood-tracker" && (
              <div>
                <Button variant="ghost" onClick={() => setActiveTab("home")} className="mb-4">
                  ← Back to Dashboard
                </Button>
                <MoodTracker />
              </div>
            )}

            {activeTab === "health-tips" && (
              <div>
                <Button variant="ghost" onClick={() => setActiveTab("home")} className="mb-4">
                  ← Back to Dashboard
                </Button>
                <HealthTips />
              </div>
            )}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
