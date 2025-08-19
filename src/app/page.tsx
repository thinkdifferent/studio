import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import PuzzleGenerator from "@/components/puzzle-generator";
import DailyStreakCard from "@/components/daily-streak-card";
import ProgressCard from "@/components/progress-card";
import LessonsCard from "@/components/lessons-card";
import { Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">Welcome back, Champion!</h1>
        <p className="text-muted-foreground">Continue your journey to become a chess master.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <DailyStreakCard />
        <ProgressCard />
        <LessonsCard />
      </div>
      <div className="grid grid-cols-1">
         <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Zap className="text-primary" />
              AI Puzzle Practice
            </CardTitle>
            <CardDescription>Generate a puzzle based on a concept to test your skills.</CardDescription>
          </CardHeader>
          <CardContent>
            <PuzzleGenerator />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
