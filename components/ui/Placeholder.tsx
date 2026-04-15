import { cn } from "@/lib/utils";

type PlaceholderProps = {
  label: string;
  className?: string;
  aspect?: "square" | "video" | "portrait" | "wide";
};

const ASPECTS: Record<NonNullable<PlaceholderProps["aspect"]>, string> = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[4/5]",
  wide: "aspect-[21/9]",
};

export function Placeholder({
  label,
  className,
  aspect = "square",
}: PlaceholderProps) {
  return (
    <div
      className={cn("placeholder-tile", ASPECTS[aspect], className)}
      role="img"
      aria-label={label}
    >
      <span>Photo: {label}</span>
    </div>
  );
}
