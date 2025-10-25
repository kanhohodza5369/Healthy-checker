import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const commonSymptoms = [
  { id: "fever", label: "Fever", severity: "high" },
  { id: "headache", label: "Headache", severity: "medium" },
  { id: "cough", label: "Cough", severity: "medium" },
  { id: "fatigue", label: "Fatigue", severity: "low" },
  { id: "sore-throat", label: "Sore Throat", severity: "medium" },
  { id: "nausea", label: "Nausea", severity: "medium" },
  { id: "shortness-breath", label: "Shortness of Breath", severity: "high" },
  { id: "body-aches", label: "Body Aches", severity: "low" },
  { id: "dizziness", label: "Dizziness", severity: "medium" },
  { id: "chest-pain", label: "Chest Pain", severity: "high" },
];

const SymptomChecker = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSymptomToggle = (symptomId: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(symptomId)
        ? prev.filter((id) => id !== symptomId)
        : [...prev, symptomId]
    );
    setResult(null);
  };

  const handleAnalyze = async () => {
    if (selectedSymptoms.length === 0) {
      toast({
        title: "No symptoms selected",
        description: "Please select at least one symptom to analyze.",
        variant: "destructive",
      });
      return;
    }

    setAnalyzing(true);

    try {
      const symptomLabels = selectedSymptoms.map(
        (id) => commonSymptoms.find((s) => s.id === id)?.label || id
      );

      const ANALYSIS_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/symptom-analysis`;
      
      const response = await fetch(ANALYSIS_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ symptoms: symptomLabels }),
      });

      if (!response.ok) {
        throw new Error("Failed to analyze symptoms");
      }

      const data = await response.json();
      setResult(data.analysis);
      setAnalyzing(false);
      toast({
        title: "Analysis Complete",
        description: "AI has analyzed your symptoms.",
      });
    } catch (error) {
      console.error("Error:", error);
      setAnalyzing(false);
      setResult(null);
      toast({
        title: "Error",
        description: "Failed to analyze symptoms. Please try again.",
        variant: "destructive",
      });
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "destructive";
      case "medium":
        return "default";
      case "low":
        return "secondary";
      default:
        return "default";
    }
  };

  return (
    <section id="symptom-checker" className="py-20">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full mb-4">
              <span className="text-sm font-medium">Symptom Checker</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Check Your Symptoms
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Select the symptoms you're experiencing and get AI-powered insights about potential causes.
            </p>
          </div>

          <Card className="p-6 md:p-8 shadow-medium">
            <h3 className="text-xl font-semibold mb-6">Select Your Symptoms</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {commonSymptoms.map((symptom) => (
                <Card
                  key={symptom.id}
                  className={`flex items-center space-x-3 p-4 cursor-pointer transition-smooth h-[70px] ${
                    selectedSymptoms.includes(symptom.id)
                      ? "border-primary bg-primary/5 border-2"
                      : "hover:border-muted-foreground"
                  }`}
                  onClick={() => handleSymptomToggle(symptom.id)}
                >
                  <Checkbox
                    checked={selectedSymptoms.includes(symptom.id)}
                    onCheckedChange={() => handleSymptomToggle(symptom.id)}
                  />
                  <div className="flex-1">
                    <span className="font-medium">{symptom.label}</span>
                  </div>
                  <Badge variant={getSeverityColor(symptom.severity)}>
                    {symptom.severity}
                  </Badge>
                </Card>
              ))}
            </div>

            <Button
              onClick={handleAnalyze}
              disabled={selectedSymptoms.length === 0 || analyzing}
              variant="hero"
              size="lg"
              className="w-full"
            >
              {analyzing ? (
                <>
                  <div className="animate-spin h-5 w-5 border-2 border-current border-t-transparent rounded-full mr-2" />
                  Analyzing Symptoms...
                </>
              ) : (
                "Analyze Symptoms"
              )}
            </Button>

            {result && (
              <Card className="mt-6 p-6 bg-muted/50 border-primary/20">
                <div>
                  <h4 className="font-semibold mb-2">Analysis Result</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {result}
                  </p>
                </div>
              </Card>
            )}
          </Card>

          <div className="mt-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
            <div className="text-sm">
              <strong className="text-destructive">Important:</strong> This tool is for informational purposes only. 
              Always consult a qualified healthcare professional for medical diagnosis and treatment.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SymptomChecker;
