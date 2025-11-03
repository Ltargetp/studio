import { BrainCircuit, Wind } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Timer } from "./timer";
import { MEDITATION_TYPES } from "@/lib/constants";

type MeditationControlsProps = {
  level: number;
  stillness: number;
  meditationType: string;
  onMeditationTypeChange: (type: string) => void;
  isMeditating: boolean;
  onToggleMeditation: () => void;
  timerDuration: number;
  onTimerComplete: () => void;
  permissionGranted: boolean | null;
  onRequestPermission: () => void;
};

export function MeditationControls({
  level,
  stillness,
  meditationType,
  onMeditationTypeChange,
  isMeditating,
  onToggleMeditation,
  timerDuration,
  onTimerComplete,
  permissionGranted,
  onRequestPermission,
}: MeditationControlsProps) {
  return (
    <Card className="w-full max-w-md bg-card/50 backdrop-blur-sm border-primary/20">
      <CardHeader>
        <CardTitle className="font-headline text-center text-3xl">Meditation Console</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 items-center">
        {isMeditating ? (
          <>
            <div className="w-full space-y-2 text-center">
                <Label className="text-lg flex items-center justify-center gap-2 font-headline"><Wind size={20} /> Stillness</Label>
                <Progress value={stillness} className="h-4 bg-primary/20" />
                <p className="text-sm text-muted-foreground">{Math.round(stillness)}% still</p>
            </div>
            <Timer duration={timerDuration} isRunning={isMeditating} onComplete={onTimerComplete} />
          </>
        ) : (
          <>
            <div className="w-full space-y-2">
              <Label htmlFor="meditation-type" className="font-headline text-lg flex items-center gap-2"><BrainCircuit size={20} /> Meditation Type</Label>
              <Select value={meditationType} onValueChange={onMeditationTypeChange}>
                <SelectTrigger id="meditation-type" className="w-full">
                  <SelectValue placeholder="Select a meditation type" />
                </SelectTrigger>
                <SelectContent>
                  {MEDITATION_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="w-full text-center">
                <Label className="font-headline text-lg">Level</Label>
                <p className="font-headline text-4xl text-primary">{level}</p>
            </div>
          </>
        )}
        
        {permissionGranted === false && (
            <Button onClick={onRequestPermission} className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                Enable Motion Tracking
            </Button>
        )}

        {permissionGranted && (
            <Button onClick={onToggleMeditation} size="lg" className="w-full">
              {isMeditating ? "End Meditation" : "Begin Meditation"}
            </Button>
        )}
      </CardContent>
    </Card>
  );
}
