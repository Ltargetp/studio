'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { YodaMaster } from '@/components/yoda-master';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';

export default function PreparePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const feedback = searchParams.get('feedback');
  
  const [explanation, setExplanation] = useState(
    feedback || "Close your eyes, you must. Breathe deep. Feel the Force flow through you. Stillness is the key."
  );

  const handleStart = () => {
    router.push('/meditate');
  };
  
  const handleReturn = () => {
    router.push('/');
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-12">
      <div className="flex flex-col items-center justify-center text-center gap-8 w-full max-w-2xl">
        <YodaMaster level={1} guidance={explanation} />
        <Card className="w-full max-w-sm bg-card/50 backdrop-blur-sm border-primary/20">
            <CardContent className="p-6 flex flex-col gap-4">
                {feedback ? (
                    <Button onClick={handleReturn} size="lg" className="w-full">
                        Return to Menu
                    </Button>
                ) : (
                    <Button onClick={handleStart} size="lg" className="w-full">
                        Begin Meditation
                    </Button>
                )}
            </CardContent>
        </Card>
      </div>
    </main>
  );
}
