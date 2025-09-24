"use client";

import { motion } from "framer-motion";

type OverviewDiagramProps = {
  className?: string;
};

export default function OverviewDiagram({ className }: OverviewDiagramProps) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 800 380"
        role="img"
        aria-label="Data to Intelligence Engine to Prioritized Actions"
        className="w-full h-auto"
      >
        <defs>
          <linearGradient id="beam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F4E7F3" />
            <stop offset="100%" stopColor="#EBD5E8" />
          </linearGradient>
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dx="0" dy="2" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.25" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <pattern id="mesh" width="12" height="12" patternUnits="userSpaceOnUse">
            <path d="M0 6L12 6M6 0L6 12" stroke="#B9ADD1" strokeWidth="0.6" opacity="0.35" />
          </pattern>
        </defs>

        <text x="40" y="36" fill="#6B4AE2" fontWeight="700" fontSize="18">How It Works</text>
        <text x="40" y="72" fill="#1F1A3A" fontWeight="800" fontSize="28">High Level Product Design</text>

        <g transform="translate(60,140)">
          <circle cx="30" cy="30" r="20" fill="#FFFFFF" stroke="#E243C4" strokeWidth="3" />
          <rect x="-20" y="110" width="120" height="32" rx="16" fill="#FFFFFF" stroke="#E243C4" />
          <text x="40" y="130" textAnchor="middle" fontSize="13" fill="#1F1A3A">Public data</text>
          <rect x="-10" y="78" width="100" height="32" rx="16" fill="#FFFFFF" stroke="#E243C4" />
          <text x="40" y="98" textAnchor="middle" fontSize="13" fill="#1F1A3A">Sensors</text>
          <rect x="-10" y="46" width="100" height="32" rx="16" fill="#FFFFFF" stroke="#E243C4" />
          <text x="40" y="66" textAnchor="middle" fontSize="13" fill="#1F1A3A">Satellite</text>
          <rect x="-36" y="142" width="152" height="32" rx="16" fill="#FFFFFF" stroke="#E243C4" />
          <text x="40" y="162" textAnchor="middle" fontSize="13" fill="#1F1A3A">Community Feedback</text>
        </g>

        <g transform="translate(220,160)" opacity="0.6">
          <path d="M0 0 L60 0" stroke="#A0A0AE" strokeWidth="6" strokeLinecap="round" />
          <path d="M60 -12 L80 0 L60 12" fill="#A0A0AE" />
        </g>

        <g transform="translate(310,70)">
          <motion.g
            initial={{ rotate: 0 }}
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
          >
            <circle cx="160" cy="160" r="120" fill="url(#mesh)" stroke="#3B2F6E" strokeWidth="2" />
            <circle cx="160" cy="160" r="90" fill="#3B2F6E" opacity="0.2" />
            <circle cx="160" cy="160" r="70" fill="#2F255A" />
          </motion.g>
          <text x="160" y="140" textAnchor="middle" fontSize="16" fill="#FFFFFF">Core AI</text>
          <text x="160" y="160" textAnchor="middle" fontSize="16" fill="#FFFFFF">+</text>
          <text x="160" y="180" textAnchor="middle" fontSize="16" fill="#FFFFFF">Scenario Simulation</text>
          <text x="160" y="200" textAnchor="middle" fontSize="16" fill="#FFFFFF">+</text>
          <text x="160" y="220" textAnchor="middle" fontSize="16" fill="#FFFFFF">Eco/Risk Frameworks</text>
          <text x="160" y="36" textAnchor="middle" fontWeight="700" fontSize="20" fill="#1F1A3A">Intelligence Engine</text>
        </g>

        <g transform="translate(540,160)" opacity="0.6">
          <path d="M0 0 L60 0" stroke="#A0A0AE" strokeWidth="6" strokeLinecap="round" />
          <path d="M60 -12 L80 0 L60 12" fill="#A0A0AE" />
        </g>

        <g transform="translate(620,130)">
          <rect x="-10" y="-20" width="180" height="190" rx="24" fill="url(#beam)" filter="url(#softShadow)" />
          <RoundedPill x={0} y={20} text="Strategic Prioritization" />
          <RoundedPill x={0} y={70} text="Custom Reports" />
          <RoundedPill x={0} y={120} text="Actionable Roadmaps" />
          <text x="80" y="-32" textAnchor="middle" fontWeight="700" fontSize="20" fill="#1F1A3A">Prioritized Actions</text>
        </g>
      </svg>
    </div>
  );
}

function RoundedPill({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={0} y={0} width={170} height={36} rx={18} fill="#FFFFFF" stroke="#E243C4" />
      <text x={85} y={23} textAnchor="middle" fontSize="13" fill="#1F1A3A">{text}</text>
    </g>
  );
}


