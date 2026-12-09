import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva("inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#79c0ff] disabled:pointer-events-none disabled:opacity-50", {
  variants: {
    variant: {
      default: "bg-[#3fb950] text-[#0d1117] hover:bg-[#56d364]",
      outline: "border border-[#30363d] bg-[#161b22] text-[#e6edf3] hover:border-[#3fb950] hover:text-[#3fb950]",
      ghost: "text-[#8b949e] hover:bg-[#21262d] hover:text-[#e6edf3]",
    },
    size: { default: "h-11 px-5 py-2", sm: "h-9 px-3", icon: "h-10 w-10" },
  },
  defaultVariants: { variant: "default", size: "default" },
});

function Button({ className, variant, size, asChild = false, ...props }: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
