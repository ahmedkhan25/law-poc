"use client";

import styles from "./AnimatedProductDiagram.module.css";

import Link from "next/link";

const routes = {
  dataIntegration: "/subsystems/data-integration",
  streaming: "/subsystems/streaming",
  apis: "/subsystems/apis",
  semantic: "/subsystems/semantic-models",
  governance: "/subsystems/governance",
  decision: "/subsystems/decision-support",
  risk: "/subsystems/risk-scenarios",
  climate: "/subsystems/climate-frameworks",
  impact: "/subsystems/impact-measurement",
  community: "/subsystems/community",
  individual: "/subsystems/individual-app-console",
  chatbot: "/subsystems/app-chatbot",
};

type Category = "all" | "inputs" | "data" | "outputs";
type Props = { activeCategory?: Category; onChangeCategory?: (c: Category) => void };

export default function AnimatedProductDiagram({ activeCategory = "all", onChangeCategory }: Props) {
  const filterChips: { label: string; value: Category }[] = [
    { label: "All", value: "all" },
    { label: "Inputs", value: "inputs" },
    { label: "Data", value: "data" },
    { label: "Outputs", value: "outputs" },
  ];
  return (
    <section aria-label="High Level Product Design" className={`${styles.root} ${
      activeCategory === "inputs" ? styles.filterInputs :
      activeCategory === "data" ? styles.filterData :
      activeCategory === "outputs" ? styles.filterOutputs : ""
    }`}>
      <div className={styles.desktopOnly}>
        <div className={styles.diagram}>
        <h2 className={styles.title}>High Level Product Design</h2>

        <div className={`${styles.filterChips} backdrop-blur bg-white/80 border border-neutral-200 rounded-full px-2 py-1 shadow-sm`}> 
          <div className="flex items-center gap-2">
            {filterChips.map((chip) => (
              <button
                key={chip.value}
                onClick={() => onChangeCategory?.(chip.value)}
                className={`px-2.5 py-1 rounded-full text-xs border transition-colors ${
                  activeCategory === chip.value
                    ? "bg-[var(--brand-purple,#6d28d9)] text-white border-transparent"
                    : "border-neutral-300 text-[var(--foreground)] hover:bg-neutral-50"
                }`}
                aria-pressed={activeCategory === chip.value}
              >
                {chip.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.inputSection} aria-label="Input">
          <div className={styles.ioTitle}>INPUT</div>
          <div className={styles.rail} aria-hidden>
            <div className={styles.tee} style={{ top: 90 }} />
            <div className={styles.tee} style={{ top: 180 }} />
            <div className={styles.tee} style={{ top: 270 }} />
            <div className={styles.tee} style={{ top: 360 }} />
          </div>
          <Link data-category="inputs" href={routes.dataIntegration} className={`${styles.ioItem} ${styles.ioBg} ${styles.focusable}`} style={{ backgroundImage: "url(/in-out/1.png)" }}> 
            <div>Various Data</div>
            <div>Sources</div>
          </Link>
          <Link data-category="inputs" href={routes.dataIntegration} className={`${styles.ioItem} ${styles.ioBg} ${styles.focusable}`} style={{ backgroundImage: "url(/in-out/2.png)" }}>
            <div>Web-based</div>
            <div>Data</div>
          </Link>
          <Link data-category="inputs" href={routes.dataIntegration} className={`${styles.ioItem} ${styles.ioBg} ${styles.focusable}`} style={{ backgroundImage: "url(/in-out/3.png)" }}>
            <div>Public Data</div>
          </Link>
          <Link data-category="inputs" href={routes.streaming} className={`${styles.ioItem} ${styles.ioBg} ${styles.focusable}`} style={{ backgroundImage: "url(/in-out/4.png)" }}>
            <div>Infrastructure &amp;</div>
            <div>IoT Data</div>
          </Link>
        </div>

        <div className={styles.coreContainer}>
          <div className={styles.dataLayer} data-category="data">
            <div className={styles.layerLabel}>DATA &amp; INTEGRATION LAYER</div>
            <Link href={routes.apis} className={`${styles.api} ${styles.apiTopLeft} ${styles.focusable}`} style={{ top: -80, left: 150 }}>Machine API</Link>
            <Link href={routes.apis} className={`${styles.api} ${styles.apiTopRight} ${styles.focusable}`} style={{ top: -80, right: 150 }}>AI API</Link>
            <Link href={routes.apis} className={`${styles.api} ${styles.apiBottomRight} ${styles.focusable}`} style={{ bottom: -40, right: 200 }}>Custom API<br/>on-demand</Link>
          </div>

          <div className={styles.intelligenceLayer} data-category="data">
            <div className={`${styles.layerLabel} ${styles.intelligenceLabel}`} style={{ top: 78 }}>INTELLIGENCE LAYER</div>

            <Link href={routes.climate} className={`${styles.framework} ${styles.frameworkTop} ${styles.focusable}`} style={{ top: 8, left: "50%", transform: "translateX(-50%)" }}>Integrated Climate Resilience Management</Link>
            <Link href={routes.impact} className={`${styles.framework} ${styles.frameworkRight} ${styles.focusable}`} style={{ top: 20, right: -35 }}>Solution Impact<br/>Measurement</Link>
            <Link href={routes.climate} className={`${styles.framework} ${styles.frameworkRight} ${styles.focusable}`} style={{ right: -35, top: "50%", transform: "translateY(-50%)" }}>Climate Adaptation<br/>Solution Framework</Link>
            <Link href={routes.semantic} className={`${styles.framework} ${styles.frameworkRight} ${styles.focusable}`} style={{ bottom: 20, right: -35 }}>Social Justice<br/>Framework</Link>
            <Link href={routes.governance} className={`${styles.framework} ${styles.frameworkBottom} ${styles.focusable}`} style={{ bottom: -15, left: "50%", transform: "translateX(-50%)" }}>Regulatory and<br/>Compliance Framework</Link>
            <Link href={routes.risk} className={`${styles.framework} ${styles.frameworkLeft} ${styles.focusable}`} style={{ bottom: 20, left: -35 }}>Risk Management<br/>Framework</Link>
            <Link href={routes.semantic} className={`${styles.framework} ${styles.frameworkLeft} ${styles.focusable}`} style={{ left: -35, top: "60%", transform: "translateY(-50%)" }}>BioDiversity<br/>Framework</Link>
            <Link href={routes.decision} className={`${styles.framework} ${styles.frameworkLeft} ${styles.focusable}`} style={{ top: 20, left: -35 }}>Priority<br/>Rationalization</Link>
            <Link href={routes.decision} className={`${styles.framework} ${styles.frameworkTop} ${styles.focusable}`} style={{ top: 300, left: "50%", transform: "translateX(-50%)", background: "rgba(168, 85, 247, 0.1)" }}>Decision-Making<br/>Intelligence</Link>
            <Link href={routes.governance} className={`${styles.framework} ${styles.frameworkLeft} ${styles.focusable}`} style={{ bottom: 80, left: -50 }}>Individual<br/>Sovereignty</Link>
          </div>

          <Link data-category="data" href={routes.decision} className={`${styles.neuralCore} ${styles.focusable}`} aria-label="Neural Networks core – go to Decision Support">
            Neural<br/>Networks
          </Link>
        </div>

        <div className={styles.outputSection} aria-label="Output">
          <div className={styles.ioTitle}>OUTPUT</div>
          <div className={`${styles.rail} ${styles.railRight}`} aria-hidden>
            <div className={styles.tee} style={{ top: 90, right: 0, left: "auto" }} />
            <div className={styles.tee} style={{ top: 180, right: 0, left: "auto" }} />
            <div className={styles.tee} style={{ top: 270, right: 0, left: "auto" }} />
            <div className={styles.tee} style={{ top: 360, right: 0, left: "auto" }} />
          </div>
          <Link data-category="outputs" href={routes.individual} className={`${styles.ioItem} ${styles.ioBg} ${styles.focusable}`} style={{ backgroundImage: "url(/in-out/out1.png)" }}>
            <div>Individual App/</div>
            <div>Console</div>
          </Link>
          <Link data-category="outputs" href={routes.community} className={`${styles.ioItem} ${styles.ioBg} ${styles.focusable}`} style={{ backgroundImage: "url(/in-out/out2.png)" }}>
            <div>Feedback</div>
            <div>Mechanism</div>
          </Link>
          <Link data-category="outputs" href={routes.chatbot} className={`${styles.ioItem} ${styles.ioBg} ${styles.focusable}`} style={{ backgroundImage: "url(/in-out/out3.png)" }}>
            <div>Closed LLM</div>
            <div>Chatbot</div>
          </Link>
          <Link data-category="outputs" href={routes.impact} className={`${styles.ioItem} ${styles.ioBg} ${styles.focusable}`} style={{ backgroundImage: "url(/in-out/out4.png)" }}>
            <div>Investor &amp;</div>
            <div>Impact Console</div>
          </Link>
        </div>

        <div className={styles.arrowRight} aria-hidden />
        <div className={styles.arrowRight2} aria-hidden />
        <div className={styles.arrowDown} aria-hidden />

        <div className={styles.techSection}>
          <div className={styles.techTitle}>TECHNOLOGY</div>
          <div className={styles.techItems}>
            <Link href={routes.governance} className={`${styles.techItem} ${styles.focusable}`}>IAMS</Link>
            <Link href={routes.decision} className={`${styles.techItem} ${styles.focusable}`}>LLM</Link>
            <Link href={routes.apis} className={`${styles.techItem} ${styles.focusable}`}>AI MCP Registry</Link>
            <Link href={routes.dataIntegration} className={`${styles.techItem} ${styles.focusable}`}>Big Data ETL</Link>
            <Link href={routes.governance} className={`${styles.techItem} ${styles.focusable}`}>Cybersecurity</Link>
          </div>
        </div>
      </div>
      </div>
      <div className={styles.mobileOnly}>
        <img src="/mobile-diagram.png" alt="Ecoheart Platform Diagram" className={styles.mobileImg} />
      </div>
    </section>
  );
}


