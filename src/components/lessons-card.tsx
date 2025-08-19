import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, BookOpen } from "lucide-react";

const lessons = [
  { title: "The Basics: How Pieces Move", completed: true },
  { title: "Opening Principles", completed: true },
  { title: "Common Checkmate Patterns", completed: false },
  { title: "Introduction to Tactics", completed: false },
];

export default function LessonsCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <BookOpen className="text-primary" />
          <span>Next Lessons</span>
        </CardTitle>
        <CardDescription>Pick up where you left off.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {lessons.map((lesson, index) => (
            <li key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${lesson.completed ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}>
                  {lesson.completed ? <Check className="w-5 h-5" /> : <span>{index + 1}</span>}
                </div>
                <span className={lesson.completed ? "text-muted-foreground line-through" : "font-medium"}>{lesson.title}</span>
              </div>
              {!lesson.completed && <Button size="sm" variant="secondary">Start</Button>}
            </li>
          ))}
        </ul>
        <Button className="w-full mt-6">View All Lessons</Button>
      </CardContent>
    </Card>
  );
}
