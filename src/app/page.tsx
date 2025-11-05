'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { YodaMaster } from '@/components/yoda-master';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Star, BrainCircuit } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 md:p-12 bg-background">
      <div className="absolute top-4 left-4 z-10">
        <Logo isAnimated={true} />
      </div>

      <div className="flex flex-col items-center justify-center text-center gap-8">
        <YodaMaster level={1} guidance="Ready to train, are you? Choose your path." />
        
        <Card className="w-full max-w-sm bg-card/50 backdrop-blur-sm border-primary/20">
          <CardHeader>
            <CardTitle className="font-headline text-3xl">Main Menu</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <Link href="/prepare" passHref>
              <Button size="lg" className="w-full">
                <BrainCircuit className="mr-2 h-5 w-5" /> Select Meditation
              </Button>
            </Link>
            <Button size="lg" variant="secondary" className="w-full" disabled>
              <Heart className="mr-2 h-5 w-5" /> Login / Register
            </Button>
            <Button size="lg" variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground" disabled>
              <Star className="mr-2 h-5 w-5" /> Go Premium
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
