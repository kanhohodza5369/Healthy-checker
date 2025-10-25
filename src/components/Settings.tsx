import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Moon, Sun, Languages, ChevronLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SettingsProps {
  onBack: () => void;
}

const Settings = ({ onBack }: SettingsProps) => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState("english");
  const { toast } = useToast();

  const zimbabweanLanguages = [
    { value: "english", label: "English" },
    { value: "shona", label: "Shona" },
    { value: "ndebele", label: "Ndebele" },
    { value: "kalanga", label: "Kalanga" },
    { value: "nambya", label: "Nambya" },
    { value: "tonga", label: "Tonga" },
    { value: "chewa", label: "Chewa" },
    { value: "chibarwe", label: "Chibarwe" },
    { value: "shangani", label: "Shangani" },
    { value: "venda", label: "Venda" },
    { value: "sotho", label: "Sotho" },
    { value: "sign", label: "Sign Language" },
  ];

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    document.documentElement.classList.toggle("dark", newMode);
    toast({
      title: newMode ? "Dark mode enabled" : "Light mode enabled",
      description: `Switched to ${newMode ? "dark" : "light"} theme`,
    });
  };

  const handleLanguageChange = (value: string) => {
    setLanguage(value);
    const selectedLang = zimbabweanLanguages.find(lang => lang.value === value);
    toast({
      title: "Language changed",
      description: `Language set to ${selectedLang?.label}`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center h-16">
          <Button variant="ghost" size="sm" onClick={onBack}>
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8 max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            <span className="bg-gradient-hero bg-clip-text text-transparent">Settings</span>
          </h1>
          <p className="text-muted-foreground">Customize your app experience</p>
        </div>

        <div className="space-y-6">
          {/* Theme Settings */}
          <Card className="border border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {isDarkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                Appearance
              </CardTitle>
              <CardDescription>
                Adjust the visual theme of the application
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="dark-mode">Dark Mode</Label>
                  <p className="text-sm text-muted-foreground">
                    Toggle between light and dark theme
                  </p>
                </div>
                <Switch
                  id="dark-mode"
                  checked={isDarkMode}
                  onCheckedChange={toggleDarkMode}
                />
              </div>
            </CardContent>
          </Card>

          {/* Language Settings */}
          <Card className="border border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Languages className="h-5 w-5" />
                Language
              </CardTitle>
              <CardDescription>
                Choose your preferred language
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="language">Select Language</Label>
                <Select value={language} onValueChange={handleLanguageChange}>
                  <SelectTrigger id="language">
                    <SelectValue placeholder="Select a language" />
                  </SelectTrigger>
                  <SelectContent>
                    {zimbabweanLanguages.map((lang) => (
                      <SelectItem key={lang.value} value={lang.value}>
                        {lang.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  All Zimbabwean languages are supported
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Info Card */}
          <Card className="border border-primary/20 bg-primary/5">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">
                <strong>Note:</strong> Language translations are currently being implemented. 
                The interface will update to reflect your selected language in future updates.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Settings;
