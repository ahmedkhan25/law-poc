"use client";

type Props = { className?: string };

// High-level product diagram inspired by the deck: Inputs → Data & Integration → Intelligence Layer → Outputs
export default function ProductOverviewDiagram({ className }: Props) {
  return (
    <div className={className}>
      <svg viewBox="0 0 1200 680" role="img" aria-label="High Level Product Design" className="w-full h-auto">
        <title>Ecoheart High Level Product Design</title>
        <desc>Inputs flow into a metadata-driven data and integration layer feeding an intelligence layer with frameworks around a neural core, producing outputs. Technology capabilities support the platform.</desc>
        <defs>
          <linearGradient id="pinkRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8E8F4" />
            <stop offset="100%" stopColor="#E9CFE5" />
          </linearGradient>
          <linearGradient id="innerRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EFE7F8" />
            <stop offset="100%" stopColor="#D6CCE9" />
          </linearGradient>
          <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2.5" />
            <feOffset dx="0" dy="2" />
            <feComponentTransfer><feFuncA type="linear" slope="0.2"/></feComponentTransfer>
            <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        <text x="60" y="60" fontSize="28" fontWeight="800" fill="#A83EB5">High Level Product Design</text>

        {/* Inputs panel */}
        <g transform="translate(60,110)">
          <rect x="0" y="0" width="220" height="380" rx="20" fill="#F9EFF7" stroke="#E3C8DE" />
          <rect x="40" y="-26" width="140" height="42" rx="21" fill="#FFFFFF" stroke="#DEB5D3"/>
          <text x="110" y="-2" textAnchor="middle" fontWeight="700" fill="#2E1F4C">INPUT</text>

          <InputItem y={70} title="Web-based" subtitle="Data" />
          <InputItem y={160} title="Public" subtitle="Data" />
          <InputItem y={250} title="Infrastructure &" subtitle="IoT Data" />
        </g>

        {/* Central rings and polar pill layout */}
        {(() => {
          const cx = 700; // absolute center x
          const cy = 300; // absolute center y
          const outerR = 270;
          const innerR = 210;
          const coreR = 76;
          const pillR = 150; // radius at which pills sit (within inner ring)
          const pills = [
            { t: "Integrated Climate\nResilience Mgmt", a: -90 },
            { t: "Biodiversity\nFramework", a: -135 },
            { t: "Priority\nRationalization", a: -165 },
            { t: "Decision-Making\nIntelligence", a: -210 },
            { t: "Regulatory &\nCompliance", a: -270 },
            { t: "Risk Management\nFramework", a: -330 },
            { t: "Climate Adaptation\nSolution", a: -15 },
            { t: "Solution Impact\nMeasurement", a: -45 },
            { t: "Social Justice\nFramework", a: -240 },
          ];
          const toXY = (r: number, deg: number) => {
            const rad = (deg * Math.PI) / 180;
            return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
          };
          return (
            <g>
              <circle cx={cx} cy={cy} r={outerR} fill="url(#pinkRing)" stroke="#E3C8DE" />
              <text x={cx} y={cy - innerR - 70} textAnchor="middle" fontSize="20" fontWeight="800" fill="#2E1F4C">DATA &amp;</text>
              <text x={cx} y={cy - innerR - 46} textAnchor="middle" fontSize="20" fontWeight="800" fill="#2E1F4C">INTEGRATION LAYER</text>

              <circle cx={cx} cy={cy} r={innerR} fill="url(#innerRing)" stroke="#D6CCE9" />
              <text x={cx} y={cy - innerR + 28} textAnchor="middle" fontSize="18" fontWeight="800" fill="#2E1F4C">INTELLIGENCE</text>
              <text x={cx} y={cy - innerR + 50} textAnchor="middle" fontSize="18" fontWeight="800" fill="#2E1F4C">LAYER</text>

              <circle cx={cx} cy={cy} r={coreR} fill="#2F255A" />
              <text x={cx} y={cy - 6} textAnchor="middle" fontSize="14" fontWeight="800" fill="#FFFFFF">
                <tspan x={cx} dy="0">Neural</tspan>
                <tspan x={cx} dy="16">Networks</tspan>
              </text>

              {pills.map((p, i) => {
                const pos = toXY(pillR, p.a);
                // Round to integers to avoid SSR/CSR floating point drift and hydration mismatches
                const x = Math.round(pos.x - 70);
                const y = Math.round(pos.y - 18);
                return (
                  <g key={i} transform={`translate(${x}, ${y})`} filter="url(#s)">
                    <rect x="0" y="0" width="140" height="36" rx="10" fill="#FFFFFF" stroke="#D9CDEB" />
                    {p.t.split("\n").map((line, li) => (
                      <text key={li} x={70} y={22 + li * -12} textAnchor="middle" fontSize="12" fill="#2E1F4C">{line}</text>
                    ))}
                  </g>
                );
              })}
            </g>
          );
        })()}

        {/* Output panel */}
        <g transform="translate(980,110)">
          <rect x="0" y="0" width="220" height="380" rx="20" fill="#F9EFF7" stroke="#E3C8DE" />
          <rect x="40" y="-26" width="140" height="42" rx="21" fill="#FFFFFF" stroke="#DEB5D3"/>
          <text x="110" y="-2" textAnchor="middle" fontWeight="700" fill="#2E1F4C">OUTPUT</text>
          <OutputItem y={80} title="Individual App/" subtitle="Console" />
          <OutputItem y={170} title="Feedback" subtitle="Mechanism" />
          <OutputItem y={260} title="Closed LLM" subtitle="Chatbot" />
          <OutputItem y={350} title="Investor &" subtitle="Impact Console" />
        </g>

        {/* Simplified directional flow with block arrows (center-aligned) */}
        <BlockArrow x1={300} y1={300} x2={460} y2={300} />
        <BlockArrow x1={940} y1={300} x2={980} y2={300} />

        {/* Technology bar */}
        <g transform="translate(380,570)">
          <rect x="0" y="0" width="600" height="80" rx="16" fill="#F1E7F7" stroke="#DCCAEF" />
          <text x="300" y="70" textAnchor="middle" fontWeight="800" fill="#2E1F4C">TECHNOLOGY</text>
          {['IAMS','LLM','MCP Registry','Big Data ETL','Cybersecurity'].map((t, i) => (
            <g key={t} transform={`translate(${20 + i * 115}, 20)`}>
              <rect x="0" y="0" width="100" height="34" rx="10" fill="#FFFFFF" stroke="#DCCAEF" />
              <text x="50" y="22" textAnchor="middle" fontSize="12" fill="#2E1F4C">{t}</text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

function BlockArrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const width = x2 - x1;
  const height = 16;
  return (
    <g>
      <rect x={x1} y={y1 - height / 2} width={width - 18} height={height} rx={8} fill="#514B6A" />
      <polygon points={`${x2 - 18},${y2 - 12} ${x2},${y2} ${x2 - 18},${y2 + 12}`} fill="#514B6A" />
    </g>
  );
}

function InputItem({ y, title, subtitle }: { y: number; title: string; subtitle: string }) {
  return (
    <g transform={`translate(20, ${y})`}>
      <circle cx="24" cy="24" r="20" fill="#FFFFFF" stroke="#DEB5D3" />
      <rect x="60" y="2" width="120" height="44" rx="10" fill="#FFFFFF" stroke="#DEB5D3" />
      <text x="120" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2E1F4C">{title}</text>
      <text x="120" y="36" textAnchor="middle" fontSize="12" fill="#2E1F4C">{subtitle}</text>
    </g>
  );
}

function OutputItem({ y, title, subtitle }: { y: number; title: string; subtitle: string }) {
  return (
    <g transform={`translate(20, ${y})`}>
      <rect x="0" y="0" width="180" height="54" rx="12" fill="#FFFFFF" stroke="#DEB5D3" />
      <text x="90" y="24" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2E1F4C">{title}</text>
      <text x="90" y="40" textAnchor="middle" fontSize="12" fill="#2E1F4C">{subtitle}</text>
    </g>
  );
}


