import React, { useEffect } from "react";

type Props = {
  open: boolean;
  options?: number[];
  selected: number;
  onSelect: (n: number) => void;
  onClose: () => void;
  onStart: () => void;
  title?: string;
  subtitle?: string;
};

export default function QuestionCountModal({
  open,
  options = [5, 10, 15, 20, 30],
  selected,
  onSelect,
  onClose,
  onStart,
  title = "Start quiz",
  subtitle = "Choose how many questions you want",
}: Props) {
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Enter") onStart();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose, onStart]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Backdrop */}
      <button
        type="button"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close"
      />

      {/* Panel */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900/90 to-slate-950/90 shadow-2xl">
        <div className="p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-white">{title}</h2>
              <p className="mt-1 text-sm text-white/70">{subtitle}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-semibold text-white/80 hover:bg-white/10"
            >
              Close
            </button>
          </div>

          <div className="mt-6 grid grid-cols-5 gap-2">
            {options.map((n) => {
              const active = selected === n;

              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => onSelect(n)}
                  className={[
                    "rounded-2xl border px-3 py-3 text-sm font-semibold transition",
                    active
                      ? "border-sky-400/40 bg-sky-500/15 text-white"
                      : "border-white/10 bg-white/5 text-white/80 hover:bg-white/10",
                  ].join(" ")}
                >
                  {n}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/80 hover:bg-white/10 sm:w-auto"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onStart}
              className="w-full rounded-2xl border border-sky-400/30 bg-gradient-to-r from-sky-500/20 to-indigo-500/20 px-5 py-3 text-sm font-semibold text-white hover:from-sky-500/25 hover:to-indigo-500/25 sm:w-auto"
            >
              Start
            </button>
          </div>

          <p className="mt-4 text-xs text-white/45">
            Press <span className="text-white/60">Enter</span> to start or{" "}
            <span className="text-white/60">Esc</span> to close.
          </p>
        </div>
      </div>
    </div>
  );
}
