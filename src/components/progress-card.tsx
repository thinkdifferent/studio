import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Star } from "lucide-react";

export default function ProgressCard() {
  const xp = 750;
  const nextLevelXp = 1000;
  const stars = 42;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Your Progress</CardTitle>
        <CardDescription>Keep up the great work!</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex justify-between items-end mb-1">
            <h4 className="font-medium">Experience Points</h4>
            <p className="text-sm text-muted-foreground">{xp} / {nextLevelXp} XP</p>
          </div>
          <Progress value={(xp / nextLevelXp) * 100} className="h-3" />
        </div>
        <div>
          <h4 className="font-medium">Stars Collected</h4>
          <div className="flex items-center gap-2 mt-1">
            <Star className="w-8 h-8 text-[hsl(var(--chart-4))] fill-[hsl(var(--chart-4))]" />
            <span className="text-3xl font-bold">{stars}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
