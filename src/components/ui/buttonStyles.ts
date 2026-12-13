import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-button text-button-text hover:bg-button-hover",
  inverse: "bg-button-inverse text-button-inverse-text hover:bg-button-inverse-hover",
};

const sizes = {
  sm: "px-4 py-2 text-small",
  md: "px-7 py-3 text-base",
};

export type ButtonStyleProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleProps = {}) {
  return cn(
    "inline-block rounded-control font-semibold transition-colors",
    variants[variant],
    sizes[size],
    className,
  );
}
