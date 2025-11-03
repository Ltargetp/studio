import { cn } from "@/lib/utils";
import { LEVEL_AURAS } from "@/lib/constants";

type YodaMasterProps = {
  level: number;
  guidance: string | null;
};

function YodaIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      fill="currentColor"
      {...props}
    >
      <path d="M50 85c-18.8 0-35.3-9.3-45-23.2.3-2.6 1-5 2.1-7.1 12.3-1.6 24.3-10.4 29.8-22.1-2.2-12.7 1.8-25.8 11.2-34.1 1.7-1.5 3.6-2.7 5.7-3.7C54.4-5.3 64.6 2.5 68.3 12.1c8.1 20.8-1.5 43.1-18.7 54.4-1.9 4.9-3.4 9.9-4.1 15.1.7.1 1.3.2 2 .2 15.8 0 30-7.8 39.4-19.6 2-1.7 4.2-2.9 6.5-3.5 1.5 2.5 2.6 5.3 3.3 8.2-10.8 13.9-28.5 23.3-48.7 23.3z" />
    </svg>
  );
}

export function YodaMaster({ level, guidance }: YodaMasterProps) {
  const auraColor = LEVEL_AURAS[level as keyof typeof LEVEL_AURAS] || LEVEL_AURAS[1];

  return (
    <div className="relative flex flex-col items-center justify-center p-4">
      <div
        className="absolute inset-0 -z-10 animate-[aura-glow_6s_ease-in-out_infinite] rounded-full blur-3xl"
        style={{
          backgroundColor: auraColor,
          boxShadow: `0 0 120px 60px ${auraColor}`,
        }}
      />
      <div className="text-primary w-48 h-48 md:w-64 md:h-64">
        <YodaIcon className="w-full h-full" />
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
