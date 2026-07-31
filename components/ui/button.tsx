import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-semibold font-body ring-offset-cream transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron/30 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95",
  {
    variants: {
      variant: {
        default:
          "bg-saffron text-white hover:bg-saffron-500 shadow-warm hover:shadow-warm-lg",
        destructive:
          "bg-spice text-white hover:bg-spice-600",
        outline:
          "border-2 border-maroon text-maroon bg-transparent hover:bg-maroon hover:text-cream",
        secondary:
          "bg-maroon-50 text-maroon hover:bg-maroon hover:text-cream",
        ghost:
          "text-charcoal-600 hover:bg-maroon-50 hover:text-maroon",
        link:
          "text-saffron underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-6 py-3",
        sm: "h-9 rounded-lg px-4 text-xs",
        lg: "h-12 rounded-xl px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
