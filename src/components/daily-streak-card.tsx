"use client";
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Flame } from "lucide-react";
import { cn } from '@/lib/utils';

export default function DailyStreakCard() {
  const [streak, setStreak] = useState(0);
  const [todayIndex, setTodayIndex] = useState(0);

  useEffect(() => {
    // In a real app, this would be fetched from a backend.
    setStreak(Math.floor(Math.random() * 6) + 1); // 1 to 6 days
    setTodayIndex(new Date().getDay());
  }, []);

  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between font-headline">
          <span>Daily Streak</span>
          <Flame className="text-[hsl(var(--chart-1))]" />
        </CardTitle>
      </CardHeader>
      <CardContent className="text-center">
        <div className="text-5xl font-bold text-[hsl(var(--chart-1))]">{streak}</div>
        <p className="text-muted-foreground">day streak!</p>
        <div className="flex justify-center gap-2 mt-4">
          {weekDays.map((day, index) => {
             const isLit = streak > 0 && index <= todayIndex && index > todayIndex - streak;
            return (
              <div
                key={index}
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors",
                  isLit && index !== todayIndex ? "bg-accent/80 text-accent-foreground" : "bg-muted text-muted-foreground",
                  isLit && index === todayIndex ? "bg-[hsl(var(--chart-1))] text-white ring-2 ring-offset-2 ring-offset-background ring-[hsl(var(--chart-1))]" : ""
                )}
              >
                {day}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
