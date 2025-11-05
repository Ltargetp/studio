import Image from "next/image";
import { cn } from "@/lib/utils";
import { LEVEL_AURAS } from "@/lib/constants";
import { PlaceHolderImages } from "@/lib/placeholder-images";

type YodaMasterProps = {
  level: number;
  guidance: string | null;
  isMeditating?: boolean;
};

export function YodaMaster({ level, guidance, isMeditating = false }: YodaMasterProps) {
  const auraColor = LEVEL_AURAS[level as keyof typeof LEVEL_AURAS] || LEVEL_AURAS[1];
  const yodaImage = PlaceHolderImages.find(p => p.id === 'yoda');
  const yodaMeditatingImage = PlaceHolderImages.find(p => p.id === 'yoda-meditating');

  const imageToShow = isMeditating ? yodaMeditatingImage : yodaImage;

  return (
    <div className="relative flex flex-col items-center justify-center p-4">
      <div
        className={cn(
          "absolute inset-0 -z-10 rounded-full blur-3xl",
          isMeditating ? "animate-[aura-glow_3s_ease-in-out_infinite]" : "animate-[aura-glow_6s_ease-in-out_infinite]"
        )}
        style={{
          backgroundColor: auraColor,
          boxShadow: `0 0 120px 60px ${auraColor}`,
        }}
      />
      <div className="text-primary w-48 h-48 md:w-64 md:h-64 relative">
        {imageToShow && (
            <Image 
                src={imageToShow.imageUrl} 
                alt={imageToShow.description} 
                width={256} 
                height={256} 
                className={cn("object-cover rounded-full", isMeditating && "animate-pulse")}
                data-ai-hint={imageToShow.imageHint}
                priority
            />
        )}
      </div>

      {guidance && (
        <div className="mt-6 relative max-w-md w-full bg-background/80 backdrop-blur-sm rounded-lg p-4 border border-primary/20 shadow-lg">
          <p className="text-center font-body text-lg text-foreground/90 italic">
            "{guidance}"
          </p>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-primary/20" />
        </div>
      )}
    </div>
  );
}
