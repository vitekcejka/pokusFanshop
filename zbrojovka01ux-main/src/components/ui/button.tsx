import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl text-sm font-medium ring-offset-background transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        hero: "bg-white text-primary font-extrabold uppercase tracking-[0.06em] rounded-2xl border-none shadow-[0_16px_36px_rgba(0,0,0,0.45),0_0_0_6px_rgba(255,255,255,0.35)] hover:scale-[1.04] hover:shadow-[0_20px_44px_rgba(0,0,0,0.5),0_0_0_8px_rgba(255,255,255,0.45)] transition-all duration-200 ease-out",
        cta: "bg-white text-primary font-extrabold uppercase tracking-[0.06em] rounded-2xl border-none shadow-[0_8px_24px_rgba(0,0,0,0.25),0_0_0_4px_rgba(255,255,255,0.2)] hover:scale-[1.04] hover:shadow-[0_12px_32px_rgba(0,0,0,0.35),0_0_0_6px_rgba(255,255,255,0.3)] transition-all duration-200 ease-out",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
        hero: "h-auto py-[18px] px-12 text-lg",
        cta: "h-auto py-3 px-8 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
