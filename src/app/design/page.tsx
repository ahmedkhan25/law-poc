"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function DesignPage() {
  return (
    <main className="px-6 md:px-10 lg:px-16 py-8">
      <div className="mb-4 text-sm"><Link href="/overview" className="text-neutral-600 hover:underline">← Back to Architecture Overview</Link></div>
      <AWSSystemDesign />
      
      <div className="mt-8 pt-8 border-t border-neutral-200">
        <Link 
          href="/overview"
          className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900 hover:underline transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Overview
        </Link>
      </div>
    </main>
  );
}

function AWSSystemDesign() {
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [showDataFlow, setShowDataFlow] = useState(false);
  const mermaidRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const mermaid = await import("mermaid");
      mermaid.default.initialize({ startOnLoad: false, theme: "default", securityLevel: "loose", fontFamily: "Inter, sans-serif", fontSize: 16 });
      if (mounted && mermaidRef.current) {
        const code = showDataFlow ? mermaidDiagram : mermaidDiagram; // placeholder if we toggle different variants later
        const { svg } = await mermaid.default.render("mermaid-diagram", code);
        mermaidRef.current.innerHTML = svg;
      }
    })();
    return () => {
      mounted = false;
    };
  }, [showDataFlow]);

  const mermaidDiagram = `
    graph LR
      subgraph "Client Layer"
        UI[React App\\nNextJS + TypeScript]
        CDN[CloudFront CDN\\nGlobal Edge Locations]
        S3WEB[S3 Static Hosting\\nReact Bundle + Assets]
      end
      subgraph "API Gateway Layer"
        APIGW[API Gateway\\nREST + WebSocket APIs]
        AUTH[Cognito User Pools\\nJWT Auth + MFA]
        LIMITER[Rate Limiting\\nThrottling + CORS]
      end
      subgraph "Compute & Orchestration"
        LAMBDA[Lambda Functions\\nNode.js/Python]
        STEPFN[Step Functions\\nDocument Workflows]
        SQS[SQS Queues\\nAsync Processing]
        BATCH[AWS Batch\\nHeavy Compute Jobs]
      end
      subgraph "Layered OCR Pipeline"
        TESS[TesseractJS\\nClient-side Fast OCR]
        QWEN[Qwen2-VL-7B\\nECS Fargate\\nHandwriting OCR]
        BEDROCK_OCR[Bedrock Claude Vision\\nComplex Documents]
        OCR_ROUTER[OCR Router Lambda\\nQuality Assessment]
      end
      subgraph "AI/ML Services"
        BEDROCK[Bedrock LLM\\nClaude-3.5-Sonnet]
        EMBED[Titan Embeddings\\nText-to-Vector]
        SAGEMAKER[SageMaker\\nCustom Models + Training]
        EVAL[AI Evaluation Pipeline\\nGolden Dataset Testing]
      end
      subgraph "Vector & Knowledge Layer"
        QDRANT[Qdrant Vector DB\\nAWS Marketplace]
        OPENSEARCH[OpenSearch\\nHybrid Vector + Text]
        NEO4J[Neo4j AuraDB\\nKnowledge Graph]
        REDIS[ElastiCache Redis\\nVector Cache + Sessions]
      end
      subgraph "Data Persistence"
        RDS[RDS PostgreSQL\\npgvector]
        DYNAMO[DynamoDB\\nMetadata]
        S3DATA[S3 Data Lake\\nDocuments]
        BACKUP[AWS Backup\\nCross-region]
      end
      subgraph "Observability & Security"
        CLOUDWATCH[CloudWatch\\nMetrics + Logs]
        XRAY[X-Ray Tracing]
        SECURITY[Security Hub\\nGuardDuty + Macie]
        KMS[AWS KMS\\nEncryption]
      end
      UI --> CDN
      CDN --> S3WEB
      UI --> APIGW
      APIGW --> AUTH
      APIGW --> LAMBDA
      LAMBDA --> STEPFN
      STEPFN --> SQS
      STEPFN --> OCR_ROUTER
      OCR_ROUTER --> TESS
      OCR_ROUTER --> QWEN
      OCR_ROUTER --> BEDROCK_OCR
      LAMBDA --> BEDROCK
      BEDROCK --> EMBED
      EMBED --> QDRANT
      EMBED --> OPENSEARCH
      LAMBDA --> NEO4J
      LAMBDA --> RDS
      LAMBDA --> DYNAMO
      LAMBDA --> S3DATA
      STEPFN --> EVAL
      EVAL --> SAGEMAKER
      LAMBDA --> CLOUDWATCH
      LAMBDA --> XRAY
      classDef client fill:#e1f5fe
      classDef api fill:#f3e5f5
      classDef compute fill:#fff3e0
      classDef ocr fill:#e8f5e8
      classDef ai fill:#fce4ec
      classDef vector fill:#f1f8e9
      classDef data fill:#e3f2fd
      classDef monitor fill:#fafafa
      class UI,CDN,S3WEB client
      class APIGW,AUTH,LIMITER api
      class LAMBDA,STEPFN,SQS,BATCH compute
      class TESS,QWEN,BEDROCK_OCR,OCR_ROUTER ocr
      class BEDROCK,EMBED,SAGEMAKER,EVAL ai
      class QDRANT,OPENSEARCH,NEO4J,REDIS vector
      class RDS,DYNAMO,S3DATA,BACKUP data
      class CLOUDWATCH,XRAY,SECURITY,KMS monitor
  `;

  const componentDetails: Record<string, { description: string; components: string[]; cost: string; benefits: string[] }> = {
    "Layered OCR": {
      description: "Multi-tier OCR pipeline for different document types and quality levels",
      components: [
        "TesseractJS: Client-side fast OCR for clear text documents",
        "Qwen2-VL-7B: Specialized handwriting and complex document OCR",
        "Bedrock Claude Vision: High-accuracy OCR for challenging documents",
        "OCR Router: Intelligent routing based on document complexity",
      ],
      cost: "$0.10–2.50 per document (tier-dependent)",
      benefits: ["Cost optimization", "Speed vs accuracy trade-offs", "Handwriting support"],
    },
    "Vector Databases": {
      description: "Scalable vector storage and similarity search infrastructure",
      components: [
        "Qdrant: High-performance vector database from AWS Marketplace",
        "OpenSearch: Hybrid vector + text search with AWS integration",
        "Redis: Vector caching and session management",
        "RDS pgvector: PostgreSQL with vector extension",
      ],
      cost: "$200–1500/month (scale-dependent)",
      benefits: ["Sub-millisecond search", "Horizontal scaling", "Advanced filtering"],
    },
    "Knowledge Graph": {
      description: "Entity relationship modeling and legal knowledge representation",
      components: [
        "Neo4j AuraDB: Managed graph database on AWS",
        "Entity extraction from legal documents",
        "Relationship mapping (parties, dates, obligations)",
        "Graph-based reasoning and inference",
      ],
      cost: "$300–800/month",
      benefits: ["Complex relationship queries", "Legal precedent linking", "Context understanding"],
    },
  };

  const architectureSpecs: Record<string, string[]> = {
    "Performance Targets": [
      "OCR Processing: <2 seconds per page (Tier 1), <10 seconds (Tier 2)",
      "Vector Search: <100ms response time",
      "End-to-end Pipeline: <30 seconds for typical documents",
      "Concurrent Users: 1000+ simultaneous",
    ],
    Scalability: [
      "Horizontal: Auto-scaling Lambda, ECS Fargate clusters",
      "Storage: S3 unlimited, RDS read replicas, DynamoDB on-demand",
      "Vector Search: Qdrant cluster scaling, OpenSearch multi-node",
      "Geographic: Multi-region deployment capability",
    ],
    "Security & Compliance": [
      "Encryption: KMS at rest, TLS 1.3 in transit",
      "Authentication: Multi-factor, JWT tokens, API keys",
      "Audit: CloudTrail, detailed access logging",
      "Compliance: SOC2, HIPAA-ready architecture",
    ],
  };

  return (
    <div className="w-full max-w-7xl mx-auto bg-gradient-to-br from-blue-50 to-indigo-100 rounded-lg p-6">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">LegalDoc AI — Advanced AWS Architecture</h1>
        <p className="text-gray-600 mb-4">Multi-modal OCR, Vector Search, and Knowledge Graph System</p>
      </div>

      <div className="bg-white rounded-lg border-2 border-gray-200 p-8 mb-6">
        <div ref={mermaidRef} className="w-full overflow-auto" style={{ minHeight: '800px', maxHeight: '90vh' }}>
          <div className="text-center py-8 text-gray-500">Loading architecture diagram...</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {Object.entries(componentDetails).map(([key, details]) => (
          <div key={key} className={`bg-white rounded-lg border-2 p-6 cursor-pointer transition-all duration-300 hover:shadow-lg ${selectedComponent === key ? "border-blue-500 shadow-lg" : "border-gray-200"}`} onClick={() => setSelectedComponent(selectedComponent === key ? null : key)}>
            <h3 className="text-lg font-bold text-gray-800 mb-3">{key}</h3>
            <p className="text-gray-600 text-sm mb-4">{details.description}</p>
            <div className="space-y-2">
              <h4 className="font-semibold text-gray-700 text-sm">Components:</h4>
              <ul className="text-xs space-y-1">
                {details.components.map((comp, index) => (
                  <li key={index} className="flex items-start"><span className="text-blue-500 mr-2">▸</span><span>{comp}</span></li>
                ))}
              </ul>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex justify-between text-sm"><span className="font-semibold text-gray-700">Cost:</span><span className="text-gray-600">{details.cost}</span></div>
            </div>
          </div>
        ))}
      </div>

      {selectedComponent && (
        <div className="bg-white border-2 border-blue-200 rounded-lg p-6 shadow-lg mb-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">{selectedComponent} — Detailed Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Key Benefits</h4>
              <ul className="text-sm space-y-1">
                {componentDetails[selectedComponent].benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start"><span className="text-green-500 mr-2">✓</span><span>{benefit}</span></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Cost Structure</h4>
              <p className="text-sm text-gray-600">{componentDetails[selectedComponent].cost}</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">Integration</h4>
              <p className="text-sm text-gray-600">Fully integrated with AWS services, auto-scaling, and monitoring</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {Object.entries(architectureSpecs).map(([category, specs]) => (
          <div key={category} className="bg-white rounded-lg p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4">{category}</h3>
            <ul className="space-y-2 text-sm">
              {specs.map((spec, index) => (
                <li key={index} className="flex items-start"><span className="text-blue-500 mr-2">▪</span><span className="text-gray-600">{spec}</span></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Layered OCR Pipeline Strategy</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-4 border border-green-200">
            <h4 className="font-bold text-green-700 mb-2">Tier 1: TesseractJS</h4>
            <p className="text-sm text-gray-600 mb-2">Client-side, fast processing</p>
            <ul className="text-xs space-y-1"><li>• Clear, typed documents</li><li>• ~1–2 seconds per page</li><li>• No server costs</li><li>• Privacy-preserving</li></ul>
          </div>
          <div className="bg-white rounded-lg p-4 border border-blue-200">
            <h4 className="font-bold text-blue-700 mb-2">Tier 2: Qwen2-VL-7B</h4>
            <p className="text-sm text-gray-600 mb-2">ECS Fargate deployment</p>
            <ul className="text-xs space-y-1"><li>• Handwritten documents</li><li>• Complex layouts</li><li>• 5–10 seconds processing</li><li>• Near GPT‑4V accuracy</li></ul>
          </div>
          <div className="bg-white rounded-lg p-4 border border-purple-200">
            <h4 className="font-bold text-purple-700 mb-2">Tier 3: Bedrock Vision</h4>
            <p className="text-sm text-gray-600 mb-2">Highest accuracy tier</p>
            <ul className="text-xs space-y-1"><li>• Damaged documents</li><li>• Mixed content types</li><li>• Premium accuracy</li><li>• Managed service</li></ul>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Enhanced Cost Analysis (Per 10K documents/month)</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div><h4 className="font-semibold mb-2">OCR Pipeline</h4><p>TesseractJS: $0 (client)</p><p>Qwen2-VL ECS: ~$800</p><p>Bedrock Vision: ~$500</p><p className="font-semibold">Subtotal: $1,300</p></div>
          <div><h4 className="font-semibold mb-2">Vector & Search</h4><p>Qdrant Cluster: ~$600</p><p>OpenSearch: ~$400</p><p>Redis Cache: ~$200</p><p className="font-semibold">Subtotal: $1,200</p></div>
          <div><h4 className="font-semibold mb-2">Knowledge Graph</h4><p>Neo4j AuraDB: ~$500</p><p>Graph Processing: ~$300</p><p>Entity Extraction: ~$400</p><p className="font-semibold">Subtotal: $1,200</p></div>
          <div><h4 className="font-semibold mb-2">Total System</h4><p>Core Services: ~$2,000</p><p>Enhanced Stack: ~$3,700</p><p className="font-bold text-lg text-blue-600">$5,700/month</p><p className="text-gray-600">($0.57 per document)</p></div>
        </div>
      </div>
    </div>
  );
}
