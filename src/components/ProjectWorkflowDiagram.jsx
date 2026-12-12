import React, { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';

function AnimatedPipe({ d, id, color = '#38bdf8', active = false, dur = '2.4s' }) {
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="4 4"
        opacity={active ? 0.85 : 0.35}
      />
      <circle r="3.4" fill={color} opacity={active ? 1 : 0.75}>
        <animateMotion dur={dur} repeatCount="indefinite" path={d} />
      </circle>
    </g>
  );
}

/**
 * 1. ConcertBooking: Theater Seat Matrix -> 120s PostgreSQL Lock -> E-Ticket + Organiser KPI
 */
function ConcertWorkflowGraphic({ activeIndex, onSelect }) {
  const seats = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const bookedSeats = new Set([1, 4, 9]);
  const heldSeats = new Set([5, 6]);

  return (
    <svg
      viewBox="0 0 360 176"
      className="aspect-[360/176] w-full overflow-visible"
      role="img"
      aria-label="ConcertBooking seat reservation workflow graphic"
    >
      <AnimatedPipe d="M 110 82 C 134 82, 138 82, 154 82" color="#3b82f6" active={activeIndex >= 0} dur="2.1s" />
      <AnimatedPipe d="M 218 72 C 238 72, 240 46, 256 46" color="#8b5cf6" active={activeIndex >= 1} dur="2.3s" />
      <AnimatedPipe d="M 218 96 C 238 96, 240 124, 256 124" color="#10b981" active={activeIndex >= 2} dur="2.5s" />

      {/* Stage 01: Interactive Theater Seat Map */}
      <g className="cursor-pointer" onClick={() => onSelect(0)}>
        <rect
          x="14"
          y="28"
          width="96"
          height="108"
          rx="12"
          className={`transition-all ${
            activeIndex === 0
              ? 'fill-white stroke-blue-600 dark:fill-midnight-800 dark:stroke-electric-400'
              : 'fill-white/85 stroke-slate-300 dark:fill-midnight-900/90 dark:stroke-white/15'
          }`}
          strokeWidth={activeIndex === 0 ? '2.2' : '1.4'}
        />
        {/* Stage Arc */}
        <path d="M 32 43 Q 62 35 92 43" fill="none" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" />
        {/* 4x3 Seat Blocks */}
        {seats.map((s) => {
          const col = s % 4;
          const row = Math.floor(s / 4);
          const sx = 28 + col * 18;
          const sy = 53 + row * 18;
          const isHeld = heldSeats.has(s);
          const isBooked = bookedSeats.has(s);
          return (
            <rect
              key={s}
              x={sx}
              y={sy}
              width="12"
              height="12"
              rx="3"
              fill={isHeld ? '#3b82f6' : isBooked ? '#94a3b8' : '#cbd5e1'}
              opacity={isHeld ? 1 : isBooked ? 0.55 : 0.7}
            />
          );
        })}
        <text x="62" y="124" textAnchor="middle" fontSize="9" fontWeight="700" className="fill-slate-800 dark:fill-white">
          01 • Seat Map UI
        </text>
      </g>

      {/* Stage 02: 120s PostgreSQL Row-Lock Hub */}
      <g className="cursor-pointer" onClick={() => onSelect(1)}>
        <rect
          x="154"
          y="40"
          width="66"
          height="84"
          rx="14"
          className={`transition-all ${
            activeIndex === 1
              ? 'fill-navy-900 stroke-blue-500 dark:fill-electric-600 dark:stroke-electric-400'
              : 'fill-white stroke-slate-300 dark:fill-midnight-800 dark:stroke-white/15'
          }`}
          strokeWidth={activeIndex === 1 ? '2.2' : '1.4'}
        />
        {/* Lock Shackle + Body */}
        <path
          d="M 179 67 V 61 A 8 8 0 0 1 195 61 V 67"
          fill="none"
          stroke={activeIndex === 1 ? '#93c5fd' : '#2563eb'}
          strokeWidth="2.4"
        />
        <rect
          x="174"
          y="67"
          width="26"
          height="20"
          rx="5"
          fill={activeIndex === 1 ? '#ffffff' : '#1e3a8a'}
        />
        <circle cx="187" cy="77" r="2.8" fill={activeIndex === 1 ? '#1e3a8a' : '#ffffff'} />
        <text
          x="187"
          y="102"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="800"
          fill={activeIndex === 1 ? '#bfdbfe' : '#2563eb'}
        >
          120s LOCK
        </text>
        <text
          x="187"
          y="114"
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="600"
          className={activeIndex === 1 ? 'fill-white' : 'fill-slate-600 dark:fill-slate-300'}
        >
          02 • Row Hold
        </text>
      </g>

      {/* Stage 03: Verified E-Ticket Stub */}
      <g className="cursor-pointer" onClick={() => onSelect(2)}>
        <rect
          x="256"
          y="20"
          width="90"
          height="54"
          rx="10"
          className={`transition-all ${
            activeIndex === 2
              ? 'fill-white stroke-purple-500 dark:fill-midnight-800 dark:stroke-orchid-400'
              : 'fill-white/90 stroke-slate-300 dark:fill-midnight-900/90 dark:stroke-white/15'
          }`}
          strokeWidth={activeIndex === 2 ? '2.2' : '1.4'}
        />
        <line x1="316" y1="26" x2="316" y2="68" stroke="#94a3b8" strokeDasharray="3 3" strokeWidth="1.2" />
        <rect x="266" y="30" width="38" height="6" rx="3" fill="#8b5cf6" />
        <rect x="266" y="41" width="30" height="4" rx="2" fill="#94a3b8" opacity="0.65" />
        {/* Mini QR grid */}
        <rect x="323" y="31" width="15" height="15" rx="2" fill="#1e293b" />
        <rect x="326" y="34" width="4" height="4" fill="#60a5fa" />
        <rect x="331" y="39" width="4" height="4" fill="#a78bfa" />
        <text x="301" y="64" textAnchor="middle" fontSize="8" fontWeight="700" className="fill-slate-800 dark:fill-white">
          03 • CB-Ticket
        </text>
      </g>

      {/* Stage 04: Organiser Dashboard Live KPI */}
      <g className="cursor-pointer" onClick={() => onSelect(3)}>
        <rect
          x="256"
          y="96"
          width="90"
          height="58"
          rx="10"
          className={`transition-all ${
            activeIndex === 3
              ? 'fill-white stroke-emerald-500 dark:fill-midnight-800 dark:stroke-emerald-400'
              : 'fill-white/90 stroke-slate-300 dark:fill-midnight-900/90 dark:stroke-white/15'
          }`}
          strokeWidth={activeIndex === 3 ? '2.2' : '1.4'}
        />
        {[12, 22, 16, 26].map((h, i) => (
          <rect
            key={i}
            x={269 + i * 16}
            y={132 - h}
            width="9"
            height={h}
            rx="2.5"
            fill={i === 3 ? '#10b981' : '#3b82f6'}
          />
        ))}
        <text x="301" y="146" textAnchor="middle" fontSize="8" fontWeight="700" className="fill-slate-800 dark:fill-white">
          04 • Organiser
        </text>
      </g>
    </svg>
  );
}

/**
 * 2. Strategic Product Placement: Kaggle Cylinder -> Calculated Metrics & Donut -> Tableau Bar/Trend Dashboard
 */
function TableauWorkflowGraphic({ activeIndex, onSelect }) {
  return (
    <svg
      viewBox="0 0 360 176"
      className="aspect-[360/176] w-full overflow-visible"
      role="img"
      aria-label="Strategic Product Placement Tableau analytics pipeline"
    >
      <AnimatedPipe d="M 96 74 C 118 74, 120 48, 138 48" color="#0ea5e9" active={activeIndex >= 0} dur="2.1s" />
      <AnimatedPipe d="M 96 102 C 118 102, 120 128, 138 128" color="#8b5cf6" active={activeIndex >= 1} dur="2.4s" />
      <AnimatedPipe d="M 218 48 C 234 48, 236 72, 248 72" color="#2563eb" active={activeIndex >= 1} dur="2.2s" />
      <AnimatedPipe d="M 218 128 C 234 128, 236 104, 248 104" color="#10b981" active={activeIndex >= 2} dur="2.6s" />

      {/* Stage 01: 3D Dataset Cylinder */}
      <g className="cursor-pointer" onClick={() => onSelect(0)}>
        <rect
          x="14"
          y="36"
          width="82"
          height="104"
          rx="12"
          className={`transition-all ${
            activeIndex === 0
              ? 'fill-white stroke-sky-500 dark:fill-midnight-800 dark:stroke-electric-400'
              : 'fill-white/85 stroke-slate-300 dark:fill-midnight-900/90 dark:stroke-white/15'
          }`}
          strokeWidth={activeIndex === 0 ? '2.2' : '1.4'}
        />
        {/* Cylinder Stack */}
        <ellipse cx="55" cy="56" rx="23" ry="7" fill="#38bdf8" />
        <path d="M 32 56 V 92 A 23 7 0 0 0 78 92 V 56" fill="#0284c7" opacity="0.85" />
        <ellipse cx="55" cy="74" rx="23" ry="6" fill="none" stroke="#bae6fd" strokeWidth="1.2" />
        <text x="55" y="114" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0284c7">
          1,000 ROWS
        </text>
        <text x="55" y="128" textAnchor="middle" fontSize="8.5" fontWeight="700" className="fill-slate-800 dark:fill-white">
          01 • Dataset
        </text>
      </g>

      {/* Stage 02: Calculated Metrics Sliders */}
      <g className="cursor-pointer" onClick={() => onSelect(1)}>
        <rect
          x="136"
          y="20"
          width="84"
          height="58"
          rx="10"
          className={`transition-all ${
            activeIndex === 1
              ? 'fill-white stroke-blue-600 dark:fill-midnight-800 dark:stroke-electric-400'
              : 'fill-white/90 stroke-slate-300 dark:fill-midnight-900/90 dark:stroke-white/15'
          }`}
          strokeWidth={activeIndex === 1 ? '2.2' : '1.4'}
        />
        {[35, 45, 55].map((y, idx) => (
          <g key={y}>
            <line x1="148" y1={y} x2="208" y2={y} stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx={162 + idx * 16} cy={y} r="4" fill={idx === 1 ? '#8b5cf6' : '#2563eb'} />
          </g>
        ))}
        <text x="178" y="70" textAnchor="middle" fontSize="8" fontWeight="700" className="fill-slate-800 dark:fill-white">
          02 • Calc Fields
        </text>
      </g>

      {/* Stage 03: BI Donut Segment Breakdown */}
      <g className="cursor-pointer" onClick={() => onSelect(2)}>
        <rect
          x="136"
          y="96"
          width="84"
          height="60"
          rx="10"
          className={`transition-all ${
            activeIndex === 2
              ? 'fill-white stroke-purple-500 dark:fill-midnight-800 dark:stroke-orchid-400'
              : 'fill-white/90 stroke-slate-300 dark:fill-midnight-900/90 dark:stroke-white/15'
          }`}
          strokeWidth={activeIndex === 2 ? '2.2' : '1.4'}
        />
        <circle cx="178" cy="119" r="14" fill="none" stroke="#e2e8f0" strokeWidth="6" />
        <circle cx="178" cy="119" r="14" fill="none" stroke="#3b82f6" strokeWidth="6" strokeDasharray="44 88" />
        <circle cx="178" cy="119" r="14" fill="none" stroke="#8b5cf6" strokeWidth="6" strokeDasharray="24 88" strokeDashoffset="-44" />
        <text x="178" y="148" textAnchor="middle" fontSize="8" fontWeight="700" className="fill-slate-800 dark:fill-white">
          03 • BI Filters
        </text>
      </g>

      {/* Stage 04: Tableau Rising Bar + Trend Story Canvas */}
      <g className="cursor-pointer" onClick={() => onSelect(3)}>
        <rect
          x="248"
          y="28"
          width="98"
          height="118"
          rx="12"
          className={`transition-all ${
            activeIndex === 3
              ? 'fill-navy-900 stroke-emerald-400 dark:fill-electric-600/30 dark:stroke-emerald-400'
              : 'fill-white stroke-slate-300 dark:fill-midnight-800 dark:stroke-white/15'
          }`}
          strokeWidth={activeIndex === 3 ? '2.2' : '1.4'}
        />
        {[22, 36, 28, 48, 56].map((h, i) => (
          <rect
            key={i}
            x={261 + i * 15}
            y={112 - h}
            width="10"
            height={h}
            rx="2.5"
            fill={i >= 3 ? '#10b981' : '#38bdf8'}
          />
        ))}
        <polyline
          points="266,86 281,72 296,80 311,60 326,50"
          fill="none"
          stroke="#fbbf24"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <text
          x="297"
          y="132"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          className={activeIndex === 3 ? 'fill-white' : 'fill-slate-800 dark:fill-white'}
        >
          04 • 8-Slide Story
        </text>
      </g>
    </svg>
  );
}

/**
 * 3. Food Genie (CraveCraft): CraveAI Chat/Voice -> Smart Taste Engine -> Paise Pricing -> Triple Role Portals
 */
function FoodGenieWorkflowGraphic({ activeIndex, onSelect }) {
  return (
    <svg
      viewBox="0 0 360 176"
      className="aspect-[360/176] w-full overflow-visible"
      role="img"
      aria-label="Food Genie AI ordering architecture diagram"
    >
      <AnimatedPipe d="M 96 88 C 110 88, 114 88, 126 88" color="#a78bfa" active={activeIndex >= 0} dur="2s" />
      <AnimatedPipe d="M 192 88 C 206 88, 210 88, 222 88" color="#3b82f6" active={activeIndex >= 1} dur="2.2s" />
      <AnimatedPipe d="M 278 72 C 292 72, 294 42, 304 42" color="#10b981" active={activeIndex >= 2} dur="2.3s" />
      <AnimatedPipe d="M 278 88 L 304 88" color="#38bdf8" active={activeIndex >= 2} dur="2.1s" />
      <AnimatedPipe d="M 278 104 C 292 104, 294 134, 304 134" color="#f472b6" active={activeIndex >= 3} dur="2.5s" />

      {/* Stage 01: CraveAI Chat & Voice Bubble */}
      <g className="cursor-pointer" onClick={() => onSelect(0)}>
        <rect
          x="12"
          y="36"
          width="84"
          height="104"
          rx="14"
          className={`transition-all ${
            activeIndex === 0
              ? 'fill-white stroke-purple-600 dark:fill-midnight-800 dark:stroke-orchid-400'
              : 'fill-white/85 stroke-slate-300 dark:fill-midnight-900/90 dark:stroke-white/15'
          }`}
          strokeWidth={activeIndex === 0 ? '2.2' : '1.4'}
        />
        {/* Voice Audio Bars inside AI Bubble */}
        <rect x="26" y="48" width="56" height="32" rx="8" fill="#6d28d9" opacity="0.16" />
        {[10, 20, 14, 22, 12].map((h, i) => (
          <rect
            key={i}
            x={35 + i * 8}
            y={64 - h / 2}
            width="4"
            height={h}
            rx="2"
            fill="#8b5cf6"
          />
        ))}
        <rect x="26" y="88" width="56" height="6" rx="3" fill="#94a3b8" opacity="0.55" />
        <rect x="34" y="99" width="40" height="6" rx="3" fill="#60a5fa" opacity="0.7" />
        <text x="54" y="128" textAnchor="middle" fontSize="8.5" fontWeight="700" className="fill-slate-800 dark:fill-white">
          01 • CraveAI
        </text>
      </g>

      {/* Stage 02: Taste Memory & Dietary Match Hub (Hexagonal/Diamond Core) */}
      <g className="cursor-pointer" onClick={() => onSelect(1)}>
        <circle
          cx="159"
          cy="88"
          r="33"
          className={`transition-all ${
            activeIndex === 1
              ? 'fill-navy-900 stroke-blue-400 dark:fill-electric-600 dark:stroke-electric-400'
              : 'fill-white stroke-slate-300 dark:fill-midnight-800 dark:stroke-white/15'
          }`}
          strokeWidth={activeIndex === 1 ? '2.4' : '1.4'}
        />
        <polygon
          points="159,68 175,88 159,108 143,88"
          fill={activeIndex === 1 ? '#ffffff' : '#2563eb'}
          opacity="0.95"
        />
        <text
          x="159"
          y="134"
          textAnchor="middle"
          fontSize="8"
          fontWeight="700"
          className="fill-slate-800 dark:fill-white"
        >
          02 • Taste Match
        </text>
      </g>

      {/* Stage 03: Supabase Paise Pricing Engine */}
      <g className="cursor-pointer" onClick={() => onSelect(2)}>
        <rect
          x="222"
          y="46"
          width="58"
          height="84"
          rx="11"
          className={`transition-all ${
            activeIndex === 2
              ? 'fill-white stroke-blue-600 dark:fill-midnight-800 dark:stroke-electric-400'
              : 'fill-white/90 stroke-slate-300 dark:fill-midnight-900/90 dark:stroke-white/15'
          }`}
          strokeWidth={activeIndex === 2 ? '2.2' : '1.4'}
        />
        <text x="251" y="76" textAnchor="middle" fontSize="14" fontWeight="800" fill="#10b981">
          ₹
        </text>
        <rect x="234" y="86" width="34" height="5" rx="2.5" fill="#3b82f6" />
        <rect x="238" y="96" width="26" height="5" rx="2.5" fill="#94a3b8" opacity="0.6" />
        <text x="251" y="120" textAnchor="middle" fontSize="7.5" fontWeight="700" className="fill-slate-800 dark:fill-white">
          03 • Cart DB
        </text>
      </g>

      {/* Stage 04: Triple Role Portals + Razorpay */}
      <g className="cursor-pointer" onClick={() => onSelect(3)}>
        {[
          { y: 26, label: 'Customer', dot: '#10b981' },
          { y: 72, label: 'Kitchen', dot: '#38bdf8' },
          { y: 118, label: 'Admin', dot: '#f472b6' },
        ].map((role) => (
          <g key={role.label}>
            <rect
              x="302"
              y={role.y}
              width="50"
              height="32"
              rx="8"
              className={`transition-all ${
                activeIndex === 3
                  ? 'fill-white stroke-emerald-500 dark:fill-midnight-800 dark:stroke-emerald-400'
                  : 'fill-white/90 stroke-slate-300 dark:fill-midnight-900/90 dark:stroke-white/15'
              }`}
              strokeWidth={activeIndex === 3 ? '2' : '1.3'}
            />
            <circle cx="313" cy={role.y + 16} r="3.5" fill={role.dot} />
            <text
              x="333"
              y={role.y + 19}
              textAnchor="middle"
              fontSize="7"
              fontWeight="700"
              className="fill-slate-700 dark:fill-slate-200"
            >
              {role.label}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

const WORKFLOW_RENDERERS = {
  'concert-booking': ConcertWorkflowGraphic,
  'strategic-product-placement': TableauWorkflowGraphic,
  'food-genie': FoodGenieWorkflowGraphic,
};

/**
 * Renders a distinct visual workflow illustration per project with live signal packets.
 */
export default function ProjectWorkflowDiagram({
  projectId = 'concert-booking',
  steps = [],
  projectName = '',
  onInspect,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    setActiveIndex(0);
  }, [projectName]);

  useEffect(() => {
    if (steps.length <= 1 || paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 2300);

    return () => window.clearInterval(timer);
  }, [steps.length, paused]);

  const activeStep = steps[activeIndex] || steps[0];
  const GraphicComponent = WORKFLOW_RENDERERS[projectId] || ConcertWorkflowGraphic;

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative flex w-full flex-col gap-2.5 overflow-hidden rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/45 p-3.5 dark:border-white/10 dark:from-midnight-950 dark:via-midnight-900 dark:to-electric-600/10"
    >
      {/* Subtle Technical Dot Pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-25"
        style={{
          backgroundImage: 'radial-gradient(rgba(59, 130, 246, 0.25) 1px, transparent 1px)',
          backgroundSize: '16px 16px',
        }}
      />

      {/* Top Mini Header */}
      <div className="relative z-10 flex items-center justify-between gap-2 px-0.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]" />
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Interactive Process Flow
          </span>
        </div>

        {onInspect && (
          <button
            type="button"
            onClick={onInspect}
            aria-label={`Inspect workflow for ${projectName}`}
            className="inline-flex items-center gap-1 rounded-md border border-navy-800/20 bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-navy-900 shadow-sm backdrop-blur-sm transition hover:bg-blue-50 dark:border-electric-400/35 dark:bg-midnight-900/90 dark:text-electric-400 dark:hover:bg-electric-500/20"
          >
            <Eye className="h-3 w-3" />
            Inspect
          </button>
        )}
      </div>

      {/* Project-Specific Unique Workflow Graphic */}
      <div className="relative z-10 w-full">
        <GraphicComponent activeIndex={activeIndex} onSelect={setActiveIndex} />
      </div>

      {/* Bottom Stage Detail Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 rounded-lg border border-slate-200/90 bg-white/95 px-2.5 py-1.5 backdrop-blur-sm dark:border-white/10 dark:bg-midnight-900/90">
        <span className="truncate text-[10px] font-semibold text-slate-700 dark:text-slate-200">
          <span className="text-navy-800 dark:text-electric-400">{activeStep?.title}:</span>{' '}
          {activeStep?.detail}
        </span>
        <span className="shrink-0 text-[10px] font-bold text-slate-500 dark:text-slate-400">
          {activeStep?.step}/0{steps.length}
        </span>
      </div>
    </div>
  );
}
