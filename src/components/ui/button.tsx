import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva("inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-30", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:bg-primary/90",
      ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
      outline: "border border-border bg-card text-foreground hover:border-primary",
      accent: "bg-[image:var(--gradient-accent)] text-primary-foreground shadow-[var(--shadow-glow)]",
    },
    size: { default: "h-11 px-5 text-sm", sm: "h-8 px-2.5 text-xs", icon: "size-10 rounded-full", dot: "h-9 w-5 rounded-full p-0" },
  },
  defaultVariants: { variant: "default", size: "default" },
});

export function Button({ className, variant, size, asChild = false, ...props }: ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}