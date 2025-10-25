import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Smile, Frown, Meh, Laugh, Angry, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

const moods = [
  { icon: Laugh, label: "Great", color: "text-green-500" },
  { icon: Smile, label: "Good", color: "text-blue-500" },
  { icon: Meh, label: "Okay", color: "text-yellow-500" },
  { icon: Frown, label: "Sad", color: "text-orange-500" },
  { icon: Angry, label: "Stressed", color: "text-red-500" },
];

const MoodTracker = () => {
  const [selectedMood, setSelectedMood] = useState("");
  const [notes, setNotes] = useState("");
  const [insights, setInsights] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedMood) {
      toast({
        title: "Select a mood",
        description: "Please select how you're feeling",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('mood-analysis', {
        body: { mood: selectedMood, notes },
      });

      if (error) throw error;

      setInsights(data.insights);
      toast({
        title: "Mood logged",
        description: "Your mood has been recorded and analyzed",
      });
    } catch (error) {
      console.error('Error:', error);
      toast({
        title: "Error",
        description: "Failed to log mood",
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
          <Smile className="h-6 w-6 text-secondary" />
          Mood Tracker
        </CardTitle>
        <CardDescription>Monitor your emotional wellbeing</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>How are you feeling today?</Label>
            <div className="grid grid-cols-5 gap-2">
              {moods.map((mood) => {
                const Icon = mood.icon;
                return (
                  <Button
                    key={mood.label}
                    type="button"
                    variant={selectedMood === mood.label ? "default" : "outline"}
                    className="flex flex-col items-center gap-2 h-auto py-4"
                    onClick={() => setSelectedMood(mood.label)}
                  >
                    <Icon className={`h-8 w-8 ${mood.color}`} />
                    <span className="text-xs">{mood.label}</span>
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea
              id="notes"
              placeholder="What's on your mind?"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
            />
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              "Log Mood"
            )}
          </Button>
        </form>

        {insights && (
          <div className="p-4 bg-muted rounded-lg space-y-2">
            <h3 className="font-semibold">Wellbeing Insights</h3>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">{insights}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MoodTracker;
