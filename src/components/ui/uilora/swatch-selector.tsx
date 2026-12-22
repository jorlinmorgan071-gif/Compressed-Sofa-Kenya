"use client";

import { cn } from "@/lib/utils";

/**
 * Fabric / colour swatch selector.
 * Ported from Uilora (https://www.uilora.com) swatch selector pattern — a
 * ring of fabric colour dots with keyboard-accessible radio semantics.
 */
export interface SwatchOption {
  id: string;
  name: string;
  hex: string;
}

export function SwatchSelector({
  swatches,
  value,
  onChange,
  label,
}: {
  swatches: SwatchOption[];
  value: string | undefined;
  onChange: (id: string) => void;
  label?: string;
}) {
  return (
    <div role="radiogroup" aria-label={label ?? "Fabric colour"}>
      <div className="flex flex-wrap items-center gap-3">
        {swatches.map((swatch) => {
          const selected = swatch.id === value;
          return (
            <button
              key={swatch.id}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={swatch.name}
              title={swatch.name}
              onClick={() => onChange(swatch.id)}
              className={cn(
                "relative h-9 w-9 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass/70 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
                selected
                  ? "ring-2 ring-brass ring-offset-2 ring-offset-canvas scale-110"
                  : "ring-1 ring-hairline hover:ring-hairline-strong hover:scale-105",
              )}
              style={{ backgroundColor: swatch.hex }}
            >
              {selected && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <span
                    aria-hidden
                    className="h-3.5 w-3.5 rounded-full border-[2.5px] border-canvas"
                    style={{ backgroundColor: swatch.hex }}
                  />
                </span>
              )}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-[11px] text-muted" aria-live="polite">
        {value
          ? swatches.find((s) => s.id === value)?.name
          : "Select a fabric colour"}
      </p>
    </div>
  );
}
