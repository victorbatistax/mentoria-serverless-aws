import * as React from "react";
import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export interface FeatureCardProps {
  icon?: LucideIcon;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  accent?: "orange" | "sky" | "teal" | "rose" | "violet" | "amber";
  className?: string;
}

const accentMap: Record<NonNullable<FeatureCardProps["accent"]>, string> = {
  orange: "from-aws-orange/30 to-aws-orange/5 border-aws-orange/30",
  sky: "from-aws-sky/30 to-aws-sky/5 border-aws-sky/30",
  teal: "from-aws-teal/30 to-aws-teal/5 border-aws-teal/30",
  rose: "from-rose-500/30 to-rose-500/5 border-rose-500/30",
  violet: "from-violet-500/30 to-violet-500/5 border-violet-500/30",
  amber: "from-amber-500/30 to-amber-500/5 border-amber-500/30",
};

const iconBgMap: Record<NonNullable<FeatureCardProps["accent"]>, string> = {
  orange: "bg-aws-orange/20 text-aws-orange",
  sky: "bg-aws-sky/20 text-aws-sky",
  teal: "bg-aws-teal/20 text-aws-teal",
  rose: "bg-rose-500/20 text-rose-300",
  violet: "bg-violet-500/20 text-violet-300",
  amber: "bg-amber-500/20 text-amber-300",
};

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon: Icon,
  title,
  description,
  children,
  accent = "orange",
  className,
}) => {
  return (
    <Card
      className={cn(
        "relative overflow-hidden bg-gradient-to-br backdrop-blur",
        accentMap[accent],
        className,
      )}
    >
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          {Icon && (
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                iconBgMap[accent],
              )}
            >
              <Icon className="h-5 w-5" />
            </div>
          )}
          <div className="min-w-0">
            <CardTitle className="text-base md:text-lg">{title}</CardTitle>
            {description && <CardDescription className="mt-1">{description}</CardDescription>}
          </div>
        </div>
      </CardHeader>
      {children && <CardContent className="text-sm text-muted-foreground">{children}</CardContent>}
    </Card>
  );
};
