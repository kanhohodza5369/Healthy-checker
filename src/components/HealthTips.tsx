import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, Loader2, Heart, Brain, Utensils, Dumbbell } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const categories = [
  { icon: Heart, label: "Heart Health", color: "text-red-500" },
  { icon: Brain, label: "Mental Health", color: "text-purple-500" },
  { icon: Utensils, label: "Nutrition", color: "text-orange-500" },
  { icon: Dumbbell, label: "Exercise", color: "text-blue-500" },
];

const HealthTips = () => {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [tips, setTips] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGetTips = async (category: string) => {
    setSelectedCategory(category);
    setLoading(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('health-tips', {
        body: { category },
      });

      if (error) throw error;

      setTips(data.tips);
      toast({
        title: "Tips generated",
        description: `Health tips for ${category} are ready`,
      });
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "Error",
        description: "Failed to generate health tips",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-accent" />
          Health Tips
        </CardTitle>
        <CardDescription>Daily personalized wellness advice</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <h3 className="font-medium text-sm">Choose a category:</h3>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.label}
                  variant={selectedCategory === category.label ? "default" : "outline"}
                  className="flex items-center gap-2 h-auto py-4"
                  onClick={() => handleGetTips(category.label)}
                  disabled={loading}
                >
                  <Icon className={`h-5 w-5 ${category.color}`} />
                  <span className="text-sm">{category.label}</span>
                </Button>
              );
            })}
          </div>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {tips && !loading && (
          <div className="p-4 bg-muted rounded-lg space-y-2">
            <h3 className="font-semibold">Tips for {selectedCategory}</h3>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">{tips}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default HealthTips;
