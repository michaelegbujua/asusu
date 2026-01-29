import { Volume2, VolumeX, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AudioButtonProps {
  onClick: () => void;
  isSpeaking: boolean;
  isSupported: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const AudioButton = ({
  onClick,
  isSpeaking,
  isSupported,
  size = "md",
  className,
}: AudioButtonProps) => {
  if (!isSupported) return null;

  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  };

  const iconSizes = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={cn(
        sizeClasses[size],
        "rounded-full hover:bg-primary/10 transition-colors",
        isSpeaking && "text-primary animate-pulse",
        className
      )}
      aria-label={isSpeaking ? "Stop audio" : "Play audio"}
    >
      {isSpeaking ? (
        <Loader2 className={cn(iconSizes[size], "animate-spin")} />
      ) : (
        <Volume2 className={iconSizes[size]} />
      )}
    </Button>
  );
};
