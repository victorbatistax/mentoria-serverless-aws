import * as React from "react";
import { ChevronLeft, ChevronRight, Maximize, Minimize, Presentation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export interface DeckProps {
  slides: React.ReactNode[];
  titles?: string[];
}

export const Deck: React.FC<DeckProps> = ({ slides, titles = [] }) => {
  const [index, setIndex] = React.useState(() => {
    if (typeof window === "undefined") return 0;
    const fromHash = parseInt(window.location.hash.replace("#", ""), 10);
    return Number.isFinite(fromHash) && fromHash > 0 ? Math.min(fromHash - 1, slides.length - 1) : 0;
  });
  const [isFs, setIsFs] = React.useState(false);

  const total = slides.length;
  const goTo = React.useCallback(
    (i: number) => setIndex(Math.min(Math.max(i, 0), total - 1)),
    [total],
  );
  const next = React.useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = React.useCallback(() => goTo(index - 1), [goTo, index]);

  React.useEffect(() => {
    window.location.hash = String(index + 1);
  }, [index]);

  React.useEffect(() => {
    const toggleFs = () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        prev();
      } else if (e.key === "Home") {
        goTo(0);
      } else if (e.key === "End") {
        goTo(total - 1);
      } else if (e.key.toLowerCase() === "f") {
        toggleFs();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, goTo, total]);

  React.useEffect(() => {
    const onFs = () => setIsFs(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const toggleFs = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex-1 px-4 py-6 md:px-8 md:py-10">
        <div className="mx-auto max-w-[1280px]">{slides[index]}</div>
      </div>

      {/* Barra de controle */}
      <div className="sticky bottom-0 z-20 border-t border-border/60 bg-background/80 backdrop-blur">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-4 py-3 md:px-8">
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
              <Presentation className="h-4 w-4" />
              <span>
                Slide {index + 1} / {total}
              </span>
              {titles[index] && (
                <span className="hidden truncate md:inline">— {titles[index]}</span>
              )}
            </div>
            <div className="flex-1">
              <Progress value={index + 1} max={total} />
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={prev}
                disabled={index === 0}
                aria-label="Slide anterior"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Anterior</span>
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={next}
                disabled={index === total - 1}
                aria-label="Próximo slide"
              >
                <span className="hidden sm:inline">Próximo</span>
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleFs}
                aria-label="Tela cheia"
                title="Tela cheia (F)"
              >
                {isFs ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
              </Button>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-1">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Ir para slide ${i + 1}`}
                className={cn(
                  "h-1.5 w-6 rounded-full transition-all",
                  i === index ? "bg-aws-orange w-10" : "bg-border hover:bg-muted-foreground/40",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
