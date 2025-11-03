"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { personalizedMeditationGuidance } from "@/ai/flows/personalized-meditation-guidance";
import { useMotionTracking } from "@/hooks/use-motion-tracking";
import { useToast } from "@/hooks/use-toast";

import { Logo } from "@/components/logo";
import { YodaMaster } from "@/components/yoda-master";
import { MeditationControls } from "@/components/meditation-controls";
import {
  INITIAL_LEVEL,
  MEDITATION_DURATION_SECONDS,
  MEDITATION_TYPES,
  LEVEL_AURAS
} from "@/lib/constants";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

type GameState = "welcome" | "ready" | "meditating" | "finished";

export default function Home() {
  const [gameState, setGameState] = useState<GameState>("welcome");
  const [level, setLevel] = useState(INITIAL_LEVEL);
  const [progress, setProgress] = useState(0);
  const [meditationType, setMeditationType] = useState(MEDITATION_TYPES[0]);
  const [yodaGuidance, setYodaGuidance] = useState<string | null>(null);
  const [isLoadingGuidance, setIsLoadingGuidance] = useState(false);
  const { toast } = useToast();

  const { stillness, requestPermission, permissionGranted, setStillness } = useMotionTracking();
  const guidanceIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const getGuidance = useCallback(async () => {
    setIsLoadingGuidance(true);
    try {
      const response = await personalizedMeditationGuidance({
        level,
        progress,
        stillness,
        meditationType,
      });
      setYodaGuidance(response.guidance);
    } catch (error) {
      console.error("Error fetching guidance:", error);
      toast({
        title: "AI Error",
        description: "Could not get guidance from the master. Check your connection.",
        variant: "destructive",
      });
      setYodaGuidance("The Force is with you, always.");
    } finally {
      setIsLoadingGuidance(false);
    }
  }, [level, progress, stillness, meditationType, toast]);

  // Welcome sequence
  useEffect(() => {
    if (gameState === "welcome") {
      setYodaGuidance("Welcome, young Padawan. Ready to begin your training, are you?");
      const timer = setTimeout(() => {
        setGameState("ready");
        setYodaGuidance("Select your path. The Force awaits.");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [gameState]);

  // Guidance logic during meditation
  const lastStillnessGuidance = useRef(Date.now());
  useEffect(() => {
    if (gameState === "meditating") {
      getGuidance();
      guidanceIntervalRef.current = setInterval(() => getGuidance(), 30000);
      
      if (stillness < 50 && (Date.now() - lastStillnessGuidance.current > 15000)) {
        getGuidance();
        lastStillnessGuidance.current = Date.now();
      }

    } else {
      if (guidanceIntervalRef.current) {
        clearInterval(guidanceIntervalRef.current);
      }
    }
    return () => {
      if (guidanceIntervalRef.current) {
        clearInterval(guidanceIntervalRef.current);
      }
    };
  }, [gameState, getGuidance, stillness]);

  const handleToggleMeditation = () => {
    if (gameState === "meditating") {
      setGameState("finished");
      setYodaGuidance("Good, it was. Rest now, you must.");
      setStillness(100);
      
      const nextLevel = level < Object.keys(LEVEL_AURAS).length ? level + 1 : 1;
      setLevel(nextLevel);
      setProgress((p) => p + 10 > 100 ? 0 : p + 10);

      setTimeout(() => {
          setGameState("ready");
          setYodaGuidance("Ready for the next challenge, are you?");
      }, 5000)

    } else if (gameState === "ready" || gameState === "finished") {
      if (permissionGranted) {
        setGameState("meditating");
        setYodaGuidance("Close your eyes. Breathe. Feel the Force around you.");
      } else {
        toast({ title: "Motion Tracking Disabled", description: "Please enable motion tracking to begin." });
      }
    }
  };

  const handleTimerComplete = () => {
    handleToggleMeditation();
  };
  
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-4 md:p-12 transition-all duration-500">
      <div className="absolute top-4 left-4 z-10">
        <Logo isAnimated={gameState === "welcome"} />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center w-full gap-8 pt-24 md:pt-0">
          <YodaMaster level={level} guidance={yodaGuidance} />
        
          <div className={cn("transition-opacity duration-1000", gameState === 'ready' || gameState === 'meditating' || gameState === 'finished' ? 'opacity-100' : 'opacity-0 pointer-events-none')}>
            <MeditationControls
              level={level}
              stillness={stillness}
              meditationType={meditationType}
              onMeditationTypeChange={setMeditationType}
              isMeditating={gameState === "meditating"}
              onToggleMeditation={handleToggleMeditation}
              timerDuration={MEDITATION_DURATION_SECONDS}
              onTimerComplete={handleTimerComplete}
              permissionGranted={permissionGranted}
              onRequestPermission={requestPermission}
            />
          </div>
      </div>
      
      {isLoadingGuidance && (
        <div className="fixed bottom-4 right-4 flex items-center gap-2 text-primary">
          <Loader2 className="animate-spin" />
          <span>Master is thinking...</span>
        </div>
      )}
    </main>
  );
}
