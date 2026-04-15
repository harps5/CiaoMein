import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  variant?: "default" | "brand" | "outline" | "spicy";
  className?: string;
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const styles = {
    default: "bg-sand text-charcoal/70",
    brand: "bg-brand/10 text-brand",
    outline: "border border-charcoal/15 text-charcoal/70",
    spicy: "bg-brand-50 text-brand-700",
  }[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider",
        styles,
        className,
      )}
    >
      {children}
    </span>
  );
}
