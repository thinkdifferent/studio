"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { handleGeneratePuzzle } from "@/app/actions";
import { useToast } from "@/hooks/use-toast";
import ChessBoard from "./chess-board";
import { Loader2, Lightbulb, Bot } from "lucide-react";
import type { GenerateChessPuzzleOutput } from "@/ai/flows/generate-chess-puzzle";
import { Separator } from "./ui/separator";

const formSchema = z.object({
  lessonConcept: z.string().min(3, "Please enter a concept.").max(50),
  skillLevel: z.enum(['beginner', 'intermediate', 'advanced']),
});

export default function PuzzleGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [puzzle, setPuzzle] = useState<GenerateChessPuzzleOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      lessonConcept: "Knight Fork",
      skillLevel: "beginner",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setPuzzle(null);
    const result = await handleGeneratePuzzle(values);
    setIsLoading(false);

    if (result.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
    } else if (result.puzzle) {
      setPuzzle(result.puzzle);
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="lessonConcept"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Chess Concept</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Pin, Skewer, Fork" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="skillLevel"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Skill Level</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a skill level" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
                <>
                 <Bot className="mr-2 h-4 w-4" />
                 Generate Puzzle
                </>
            )}
          </Button>
        </form>
      </Form>

      <div className="bg-muted/50 rounded-lg p-4 min-h-[300px] flex flex-col justify-center items-center">
        {isLoading && (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p>Our AI coach is thinking...</p>
          </div>
        )}
        {puzzle && (
          <div className="space-y-4 w-full animate-in fade-in">
            <ChessBoard fen={puzzle.puzzleFen} />
            <div className="bg-background p-4 rounded-md border">
                <h3 className="font-semibold text-lg flex items-center gap-2 mb-2"><Lightbulb className="text-[hsl(var(--chart-4))]" /> Solution</h3>
                <Separator className="my-2"/>
                <p className="font-mono text-base bg-muted p-2 rounded-md inline-block mb-2">{puzzle.solutionMoves.join(' ')}</p>
                <p className="text-sm text-foreground/80">{puzzle.explanation}</p>
            </div>
          </div>
        )}
        {!isLoading && !puzzle && (
          <div className="text-center text-muted-foreground">
            <p>Your generated puzzle will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
