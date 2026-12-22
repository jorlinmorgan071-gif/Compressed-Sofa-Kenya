import * as React from "react";
import { cn } from "@/lib/utils";

const inputClass = cn(
  "flex h-11 w-full rounded-xl border border-hairline bg-canvas/60 px-4 text-sm text-alabaster",
  "placeholder:text-muted-deep transition-colors focus:border-hairline-strong focus:outline-none",
  "focus-visible:ring-2 focus-visible:ring-brass/50 disabled:opacity-50",
);

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, ...props }, ref) => (
    <input ref={ref} className={cn(inputClass, className)} {...props} />
  ),
);
Input.displayName = "Input";

const Label = React.forwardRef<HTMLLabelElement, React.ComponentProps<"label">>(
  ({ className, ...props }, ref) => (
    <label
      ref={ref}
      className={cn("text-[11px] font-semibold uppercase tracking-[0.16em] text-muted", className)}
      {...props}
    />
  ),
);
Label.displayName = "Label";

export { Input, Label, inputClass };
