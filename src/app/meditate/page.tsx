'use client';

import { useState, useEffect } from "react";
import { useRouter } from 'next/navigation';
import { YodaMaster } from "@/components/yoda-master";
import { Timer } from "@/components/timer";
import { MEDITATION_DURATION_SECONDS } from "@/lib/constants";
import { useToast } from "@/hooks/use-toast";
import { personalizedMeditationGuidance } from "@/ai/flows/personalized-meditation-guidance";

export default function MeditatePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleTimerComplete = async () => {
    toast({
      title: "Meditation Complete",
      description: "Well done, Padawan. The Force is strong with you.",
    });

    try {
      const response = await personalizedMeditationGuidance({
        level: 1,
        progress: 10,
        stillness: 85, // Placeholder value
        meditationType: "Relaxation",
      });
      // Redirect to prepare page with feedback
      router.push(`/prepare?feedback=${encodeURIComponent(response.guidance)}`);
    } catch (error) {
        console.error("Error getting feedback:", error);
        // Redirect even if AI fails
        router.push(`/prepare?feedback=${encodeURIComponent("Good, it was. Rest now, you must.")}`);
    }
  };

  if (!isClient) {
    return null; // Render nothing on the server
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-12 bg-white transition-colors duration-1000">
        <div className="absolute inset-0 bg-white animate-[pulse_5s_ease-in-out_infinite]" />
        <div className="z-10 flex flex-col items-center gap-8">
            <YodaMaster level={4} guidance={null} isMeditating={true} />
            <Timer 
                duration={MEDITATION_DURATION_SECONDS} 
                isRunning={true} 
                onComplete={handleTimerComplete} 
            />
        </div>
    </main>
  );
}
