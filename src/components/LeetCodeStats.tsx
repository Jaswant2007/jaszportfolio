import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { getLeetCodeStats } from "@/lib/leetcode.functions";
import { leetcodeUsername, codingProfiles } from "@/data/portfolio";
import { RefreshCw } from "lucide-react";

const profileUrl =
  codingProfiles.find((p) => p.label === "LeetCode")?.href ??
  `https://leetcode.com/u/${leetcodeUsername}/`;

export function LeetCodeStats() {
  const fetchStats = useServerFn(getLeetCodeStats);

  const { data, isFetching, refetch } = useQuery({
    queryKey: ["leetcode-stats", leetcodeUsername],
    queryFn: () => fetchStats({ data: { username: leetcodeUsername } }),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });

  const nf = useMemo(() => new Intl.NumberFormat("en-US"), []);

  const totalSolved = data?.totalSolved ?? 23;
  const easySolved = data?.easySolved ?? 23;
  const mediumSolved = data?.mediumSolved ?? 0;
  const hardSolved = data?.hardSolved ?? 0;
  const ranking = data?.ranking ?? 4208057;
  const contestRating = data?.contestRating != null ? nf.format(data.contestRating) : "—";

  return (
    <div className="relative overflow-hidden rounded-3xl border border-sky-900/40 bg-[#060b13] p-6 sm:p-8 text-white shadow-2xl">
      {/* 🌌 Deep Space Radial Nebula Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.18),rgba(255,255,255,0))]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,78,59,0.18),transparent_70%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-40 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Floating 3D Glass Crystal 1 (Top-Left) */}
      <div className="pointer-events-none absolute left-6 top-20 h-16 w-16 -rotate-12 rounded-xl border border-white/30 bg-gradient-to-br from-white/20 via-sky-400/10 to-emerald-400/10 shadow-[0_0_25px_rgba(56,189,248,0.25),inset_0_0_15px_rgba(255,255,255,0.4)] backdrop-blur-md animate-[pulse_6s_ease-in-out_infinite]" />

      {/* Floating Mini Glass Crystal 2 (Lower-Left) */}
      <div className="pointer-events-none absolute left-6 bottom-20 h-9 w-9 rotate-45 rounded-lg border border-white/25 bg-white/10 shadow-[0_0_12px_rgba(255,255,255,0.2),inset_0_0_6px_rgba(255,255,255,0.3)] backdrop-blur-sm" />

      {/* Floating Mini Glass Crystal 3 (Top-Right) */}
      <div className="pointer-events-none absolute right-8 top-16 h-10 w-10 rotate-12 rounded-lg border border-white/25 bg-white/10 shadow-[0_0_12px_rgba(255,255,255,0.2),inset_0_0_6px_rgba(255,255,255,0.3)] backdrop-blur-sm" />

      {/* Floating Large 3D Glass Crystal 4 (Bottom-Right with Sparkle) */}
      <div className="pointer-events-none absolute -bottom-10 -right-6 h-36 w-36 rotate-12 rounded-3xl border border-white/40 bg-gradient-to-tl from-white/20 via-sky-300/15 to-transparent shadow-[0_0_40px_rgba(56,189,248,0.3),inset_0_0_20px_rgba(255,255,255,0.5)] backdrop-blur-md">
        <span className="absolute top-6 left-6 text-xl text-white/90 drop-shadow-[0_0_8px_rgba(255,255,255,0.9)] animate-pulse">
          ✦
        </span>
      </div>

      {/* TOP BAR: Title & Refresh */}
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white drop-shadow-[0_0_15px_rgba(56,189,248,0.35)]">
            LeetCode
          </h2>
          <p className="mt-1 text-sm text-sky-200/70">
            Daily DSA practice. Stats are pulled live from my public LeetCode profile.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refetch()}
          disabled={isFetching}
          className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-950/60 px-4 py-1.5 text-xs font-semibold text-sky-200 shadow-[0_0_15px_rgba(56,189,248,0.25)] backdrop-blur-md transition-all hover:border-sky-300 hover:bg-sky-900/80 active:scale-95 disabled:opacity-50"
        >
          <RefreshCw className={`h-3 w-3 ${isFetching ? "animate-spin" : ""}`} />
          <span>{isFetching ? "Refreshing…" : "Refresh"}</span>
        </button>
      </div>

      {/* MAIN SPATIAL CONSTELLATION DISPLAY */}
      <div className="relative z-10 my-6 min-h-[360px] flex flex-col justify-center">
        {/* SVG Curved Glowing Fiber Connections */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="cyanLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ade80" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="amberLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#fb923c" stopOpacity="0.8" />
            </linearGradient>
            <linearGradient id="roseLine" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#f43f5e" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Filament to Easy Pod */}
          <path
            d="M 50% 45% C 35% 35%, 25% 35%, 18% 38%"
            stroke="url(#cyanLine)"
            strokeWidth="1.5"
            fill="none"
            className="opacity-70 animate-pulse"
          />
          {/* Filament to Medium Pod */}
          <path
            d="M 50% 45% C 65% 30%, 75% 25%, 82% 28%"
            stroke="url(#amberLine)"
            strokeWidth="1.5"
            fill="none"
            className="opacity-60"
          />
          {/* Filament to Hard Pod */}
          <path
            d="M 50% 45% C 65% 50%, 75% 52%, 82% 52%"
            stroke="url(#roseLine)"
            strokeWidth="1.5"
            fill="none"
            className="opacity-60"
          />
          {/* Orbit Rings */}
          <ellipse
            cx="50%"
            cy="45%"
            rx="180"
            ry="70"
            stroke="rgba(56, 189, 248, 0.15)"
            strokeWidth="1"
            fill="none"
            strokeDasharray="4 6"
            className="rotate-[-12deg] origin-center"
          />
        </svg>

        {/* Spatial Grid containing Left Pods, Center Cube, Right Pods */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* LEFT COLUMN: EASY + GLOBAL RANK */}
          <div className="md:col-span-3 space-y-3 z-20">
            {/* EASY POD */}
            <div className="rounded-2xl border border-emerald-500/50 bg-[#0d1f1a]/85 p-3.5 text-center shadow-[0_0_20px_rgba(16,185,129,0.25)] backdrop-blur-md transition-transform hover:scale-102">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]">
                EASY
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {easySolved}
              </p>
            </div>

            {/* GLOBAL RANK POD */}
            <div className="rounded-2xl border border-sky-500/35 bg-[#0a1424]/85 p-3.5 text-center shadow-[0_0_20px_rgba(56,189,248,0.2)] backdrop-blur-md transition-transform hover:scale-102">
              <p className="text-[11px] font-bold uppercase tracking-wider text-sky-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]">
                GLOBAL RANK
              </p>
              <p className="mt-1 font-display text-base sm:text-lg font-bold text-white">
                {ranking ? nf.format(ranking) : "—"}
              </p>
            </div>
          </div>

          {/* CENTER COLUMN: 3D HOLOGRAPHIC GLASS CUBE & ENERGY ORBITS */}
          <div className="md:col-span-6 flex flex-col items-center justify-center relative py-6 z-20">
            {/* Concentric Glowing Green Energy Orbs Ring */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
                const rad = (deg * Math.PI) / 180;
                const x = Math.cos(rad) * 90;
                const y = Math.sin(rad) * 70;
                return (
                  <div
                    key={`orb-${i}`}
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                    }}
                    className="absolute flex h-6 w-6 items-center justify-center rounded-full border border-emerald-400/80 bg-emerald-500/20 shadow-[0_0_15px_rgba(74,222,128,0.7),inset_0_0_8px_rgba(74,222,128,0.8)] backdrop-blur-sm animate-[pulse_3s_ease-in-out_infinite]"
                  >
                    <div className="h-2 w-2 rounded-full border border-emerald-300 bg-emerald-400 shadow-[0_0_6px_#4ade80]" />
                  </div>
                );
              })}
            </div>

            {/* 🧊 Center Glowing Glass Tesseract Cube */}
            <div className="relative z-30 flex h-36 w-36 flex-col items-center justify-center rounded-3xl border-2 border-white/60 bg-gradient-to-br from-white/30 via-sky-400/20 to-emerald-400/20 shadow-[0_0_40px_rgba(56,189,248,0.5),inset_0_0_25px_rgba(255,255,255,0.6)] backdrop-blur-xl transition-transform duration-500 hover:scale-105">
              <div className="absolute top-2 left-3 right-3 h-4 rounded-t-2xl bg-gradient-to-b from-white/50 to-transparent pointer-events-none" />

              <p className="font-display text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.9)]">
                {totalSolved}
              </p>
              <p className="mt-0.5 text-center text-xs font-semibold leading-tight text-sky-100 drop-shadow-[0_0_8px_rgba(56,189,248,0.8)]">
                Problems<br />Solved
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: MEDIUM + HARD + CONTEST RATING */}
          <div className="md:col-span-3 space-y-3 z-20">
            {/* MEDIUM POD */}
            <div className="rounded-2xl border border-amber-500/40 bg-[#1f1710]/85 p-3.5 text-center shadow-[0_0_20px_rgba(245,158,11,0.2)] backdrop-blur-md transition-transform hover:scale-102">
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]">
                MEDIUM
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {mediumSolved}
              </p>
            </div>

            {/* HARD POD */}
            <div className="rounded-2xl border border-rose-500/40 bg-[#201015]/85 p-3.5 text-center shadow-[0_0_20px_rgba(244,63,94,0.2)] backdrop-blur-md transition-transform hover:scale-102">
              <p className="text-[11px] font-bold uppercase tracking-wider text-rose-400 drop-shadow-[0_0_8px_rgba(251,113,133,0.5)]">
                HARD
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {hardSolved}
              </p>
            </div>

            {/* CONTEST RATING POD */}
            <div className="rounded-2xl border border-sky-900/50 bg-[#0a1424]/75 p-3.5 text-center shadow-lg backdrop-blur-md">
              <p className="text-[10px] font-bold uppercase tracking-wider text-sky-300/80">
                CONTEST RATING
              </p>
              <p className="mt-1 font-display text-base font-bold text-white">
                {contestRating}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM ACTION BUTTON */}
      <div className="relative z-10 mt-2 flex items-center justify-between">
        <a
          href={profileUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-gradient-to-b from-[#1c2430] to-[#0e141c] px-6 py-2.5 text-xs font-semibold text-white shadow-[0_4px_20px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.3)] transition-all hover:border-sky-400/50 hover:from-[#242e3d] hover:to-[#121a24] hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] active:scale-98"
        >
          <span>View LeetCode profile ↗</span>
        </a>
      </div>
    </div>
  );
}
