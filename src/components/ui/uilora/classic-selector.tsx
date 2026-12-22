"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Classic selector.
 * Ported from Uilora (https://www.uilora.com/get-started/web/components/special-elements/selector/classic-selectors)
 * — an accessible radio-group of options with a checked brass state. Used for
 * sofa size, delivery mode and delivery zone selection.
 */
export interface SelectorOption<T extends string = string> {
  value: T;
  label: string;
  hint?: string;
  trailing?: string;
  disabled?: boolean;
}

export function ClassicSelector<T extends string = string>({
  options,
  value,
  onChange,
  name,
  label,
  columns,
  className,
}: {
  options: SelectorOption<T>[];
  value: T | undefined;
  onChange: (value: T) => void;
  name: string;
  label?: string;
  columns?: 1 | 2 | 3;
  className?: string;
}) {
  return (
    <div role="radiogroup" aria-label={label ?? name} className={cn("w-full", className)}>
      <div
        className={cn(
          "grid gap-2",
          columns === 1 && "grid-cols-1",
          (columns === 2 || columns === undefined) && "grid-cols-2",
          columns === 3 && "grid-cols-3",
        )}
      >
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={option.disabled}
              onClick={() => onChange(option.value)}
              className={cn(
                "group relative flex flex-col items-start gap-0.5 rounded-2xl border px-4 py-3 text-left transition-all duration-300",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/60",
                selected
                  ? "border-brass/70 bg-brass/10 shadow-[0_0_0_1px_rgba(218,185,130,0.35),0_10px_28px_-14px_rgba(218,185,130,0.45)]"
                  : "border-hairline bg-canvas/50 hover:border-hairline-strong hover:bg-panel-hover/60",
                option.disabled && "opacity-40 pointer-events-none",
              )}
            >
              <span className="flex w-full items-center justify-between gap-2">
                <span
                  className={cn(
                    "text-sm font-semibold",
                    selected ? "text-brass" : "text-alabaster",
                  )}
                >
                  {option.label}
                </span>
                {option.trailing && (
                  <span className="text-[11px] font-medium tabular-nums text-muted">
                    {option.trailing}
                  </span>
                )}
                {selected && <Check className="h-3.5 w-3.5 shrink-0 text-brass" aria-hidden />}
              </span>
              {option.hint && (
                <span className="text-[11px] leading-snug text-muted">{option.hint}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
