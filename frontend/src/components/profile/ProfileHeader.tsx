import React from "react";

interface ProfileHeaderCardProps {
  fullName: string;
  majorLine: string;
  availability: string;
  nodeId?: string;
  onBack?: () => void;
}

export default function ProfileHeaderCard({
  fullName,
  majorLine,
  availability,
  nodeId = "NODE_ID: TRH-9402",
  onBack,
}: ProfileHeaderCardProps) {
  return (
    <>
      {/* Top Header */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-purple-900/40 bg-[#120c22]/95 px-4 py-3.5 backdrop-blur">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack ?? (() => window.history.back())}
            aria-label="رجوع"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-500/25 bg-purple-950/50 text-purple-200 transition hover:border-purple-400/50 hover:bg-purple-900/50"
          >
            →
          </button>
          <h1 className="text-base font-bold tracking-wide text-white">Profile Edit</h1>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-purple-400/30 bg-purple-950/70 text-xs font-semibold text-purple-200">
          {fullName.trim().slice(0, 1) || "P"}
        </div>
      </header>

      {/* Hero / Identity Card */}
      <section className="overflow-hidden rounded-2xl border border-purple-500/20 bg-[#150f26] shadow-lg">
        <div className="relative h-28 w-full bg-gradient-to-l from-purple-900/60 via-[#1d1436] to-[#110b20]">
          <span className="absolute top-3 right-3 rounded-full border border-purple-400/30 bg-[#130d24]/85 px-2.5 py-1 font-mono text-[11px] text-purple-200">
            {nodeId}
          </span>
        </div>

        <div className="px-4 pb-4">
          <div className="-mt-10 flex items-end justify-between gap-3">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-purple-400/40 bg-[#231842] text-xl font-bold text-purple-200 shadow-md">
              {fullName.trim().slice(0, 2) || "PR"}
            </div>
          </div>

          <div className="mt-3">
            <div className="flex items-center gap-1.5">
              <h2 className="text-lg font-bold text-white">{fullName}</h2>
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-purple-500 text-[10px] font-bold text-white">
                ✓
              </span>
            </div>
            <p className="mt-0.5 text-xs text-slate-400">{majorLine}</p>

            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-purple-400/25 bg-purple-950/60 px-3 py-1 text-xs text-purple-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{availability}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}