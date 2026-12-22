"use client";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const SIZES = [
  {
    name: "1-Seater",
    seats: "1",
    best: "Accent chairs, studios, bedrooms",
    dims: "≈ 85 × 80 × 78 cm",
  },
  {
    name: "2-Seater",
    seats: "2",
    best: "Small living rooms, couples, offices",
    dims: "≈ 150 × 85 × 80 cm",
  },
  {
    name: "3-Seater",
    seats: "3",
    best: "Family living rooms",
    dims: "≈ 205 × 88 × 82 cm",
  },
  {
    name: "L-Shape",
    seats: "4–5",
    best: "Open-plan spaces, corner anchoring",
    dims: "≈ 265 × 175 × 82 cm",
  },
  {
    name: "Sectional",
    seats: "5–7",
    best: "Large families, hosting, lounging",
    dims: "≈ 310 × 195 × 82 cm",
  },
];

/** Size-guide dialog with the store's size ladder. */
export function SizeGuideDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0">
        <DialogHeader>
          <DialogTitle>Size Guide</DialogTitle>
          <DialogDescription>
            Every design ships vacuum-sealed to roughly a third of its size —
            dimensions below are indicative assembled sizes. Confirm exact
            measurements in Store #7.
          </DialogDescription>
        </DialogHeader>
        <div className="px-6 pb-6 sm:px-8 sm:pb-8">
          <div className="overflow-hidden rounded-2xl border border-hairline">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="bg-brass/10 text-[10px] font-bold uppercase tracking-[0.16em] text-brass">
                  <th className="px-4 py-3">Size</th>
                  <th className="px-4 py-3">Seats</th>
                  <th className="hidden px-4 py-3 sm:table-cell">Best for</th>
                  <th className="px-4 py-3">Assembled</th>
                </tr>
              </thead>
              <tbody>
                {SIZES.map((s) => (
                  <tr key={s.name} className="border-t border-hairline/50 text-muted">
                    <td className="px-4 py-3 font-semibold text-alabaster">{s.name}</td>
                    <td className="px-4 py-3 tabular-nums">{s.seats}</td>
                    <td className="hidden px-4 py-3 sm:table-cell">{s.best}</td>
                    <td className="px-4 py-3">{s.dims}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[12px] leading-relaxed text-muted-deep">
            Tip: measure your doorway and corridor before choosing a Sectional
            — remember, every sofa arrives compressed, so tight staircases are
            far less of a problem than with conventional sofas.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
