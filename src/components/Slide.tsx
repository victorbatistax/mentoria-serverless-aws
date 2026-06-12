import * as React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export interface SlideProps {
  eyebrow?: string;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children?: React.ReactNode;
  align?: "start" | "center";
  variant?: "default" | "cover";
  className?: string;
  /** Se true, remove o padding do container interno (para slides com layout customizado) */
  bare?: boolean;
}

export const Slide: React.FC<SlideProps> = ({
  eyebrow,
  title,
  subtitle,
  children,
  align = "start",
  variant = "default",
  className,
  bare = false,
}) => {
  return (
    <div
      className={cn(
        "slide-host relative mx-auto w-full max-w-[1280px] overflow-hidden rounded-2xl border border-white/5 bg-card/40 backdrop-blur",
        "min-h-[680px] aspect-[16/9]",
        variant === "cover" && "ring-glow",
        className,
      )}
    >
      {/* Decoração de fundo */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-40 h-[420px] w-[420px] rounded-full bg-aws-orange/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-aws-sky/10 blur-3xl" />
      </div>

      <div
        className={cn(
          "relative flex h-full flex-col",
          bare ? "p-0" : "p-10 md:p-14",
          align === "center" && "items-center justify-center text-center",
        )}
      >
        {(eyebrow || title || subtitle) && (
          <header className={cn("mb-6 animate-fade-in", align === "center" && "max-w-3xl")}>
            {eyebrow && (
              <Badge variant="info" className="mb-3 uppercase tracking-wider">
                {eyebrow}
              </Badge>
            )}
            {title && (
              <h1
                className={cn(
                  "font-bold leading-tight tracking-tight",
                  variant === "cover"
                    ? "text-5xl md:text-6xl gradient-text"
                    : "text-3xl md:text-4xl text-foreground",
                )}
              >
                {title}
              </h1>
            )}
            {subtitle && (
              <p
                className={cn(
                  "mt-3 text-muted-foreground",
                  variant === "cover" ? "text-lg md:text-xl" : "text-base md:text-lg",
                )}
              >
                {subtitle}
              </p>
            )}
          </header>
        )}

        <div className={cn("flex-1 animate-fade-in", align === "center" && "w-full")}>
          {children}
        </div>
      </div>
    </div>
  );
};
