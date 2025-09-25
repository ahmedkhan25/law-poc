# LegalDoc AI - Architecture Site

> AI-powered legal document processing system with advanced OCR, vector search, and knowledge graph capabilities

## Overview

LegalDoc AI is a focused, retrieval-augmented pipeline that ingests PDFs, extracts deadlines, obligations, and critical information, presenting actionable insights with citations and human-in-the-loop review. This architecture site showcases the system design and proof-of-concept implementation.

### Key Features

- **Multi-tier OCR Pipeline**: Client-side TesseractJS, Qwen2-VL-7B for handwriting, and Bedrock Claude Vision
- **Vector Search**: Qdrant, OpenSearch, and Redis for sub-millisecond semantic retrieval
- **Knowledge Graph**: Neo4j for entity relationships and legal precedent linking
- **Prompt-RAG**: Context-aware question answering with source citations
- **Human-in-the-Loop**: Confidence scoring and review interfaces

## Live Demo

Visit [http://localhost:3000](http://localhost:3000) to explore:
- **Problem Statement** - Understanding legal document challenges
- **Architecture Overview** - System design and subsystems
- **POC Demo** - Interactive document processing demonstration

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- OpenAI API key for LLM features
- Git for version control

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/law-poc.git
cd law-poc
```

2. Install dependencies:
```bash
pnpm install
```

3. Create `.env.local` with required environment variables:
```bash
# OpenAI (server-side)
OPENAI_API_KEY=your_openai_api_key

# CopilotKit (public premium license)
NEXT_PUBLIC_CPK_PUBLIC_LICENSE_KEY=ck_pub_42b62b088451b69cc03f53cb507f48da

# Optional: OpenAI Model (defaults to gpt-4)
OPENAI_MODEL=gpt-4

# Optional: PDF base URL for citations
NEXT_PUBLIC_PDF_BASE_URL=
```

4. Run the development server:
```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
pnpm build
pnpm start
```

## Project Structure

```
law-poc/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Homepage with video intro
│   │   ├── overview/          # Architecture overview
│   │   ├── problem/           # Problem statement
│   │   ├── demo/              # Interactive POC
│   │   ├── design/            # AWS system design
│   │   ├── subsystems/        # Individual subsystem pages
│   │   └── api/               # API routes
│   │       └── prompt-rag/    # Document processing endpoints
│   └── components/            # Reusable UI components
├── public/
│   ├── sample-docs/           # Sample legal documents
│   ├── video/                 # Demo videos
│   └── data/                  # TOC and reference data
└── docs/                      # Architecture documentation
```

## API Endpoints

### Prompt-RAG Endpoints

- `GET /api/prompt-rag/{doc}/toc` - Get table of contents
- `GET /api/prompt-rag/{doc}/actionables` - Extract actionable items
- `POST /api/prompt-rag/{doc}/select` - Semantic search
- `POST /api/prompt-rag/{doc}/chat` - Q&A with citations

Where `{doc}` is either `scheduling` or `discovery`.

### CopilotKit Integration

- `POST /api/copilotkit` - AI assistant runtime endpoint

## Architecture Subsystems

1. **Ingestion & OCR** - Multi-format document processing
2. **Classification & Metadata** - Document type detection and tagging
3. **Chunking & Embeddings** - Vector store preparation
4. **Retrieval & RAG** - Context-aware question answering
5. **Deadline Extraction** - Date normalization and task identification
6. **Trust & HITL** - Confidence scoring and human review
7. **Compliance & Audit** - Security and tracking
8. **Ops & Scalability** - Performance and cost optimization

## Implementation Timeline

Based on the original implementation plan:

### ✅ Phase 1 - Scaffold & Gate (Complete)
- Next.js app with App Router and Tailwind CSS
- Authentication with login page and middleware
- Base layout with navigation and branding

### ✅ Phase 2 - Content Framework (Complete)
- Dynamic routing for subsystems
- MDX content support
- Mermaid diagram integration

### ✅ Phase 3 - Diagrams & Visuals (Complete)
- Interactive system architecture diagrams
- AWS infrastructure visualization
- Responsive design with animations

### ✅ Phase 4 - Polish & Review (Complete)
- Mobile-responsive design
- Accessibility improvements
- Technical accuracy alignment

### 🚀 Phase 5 - Deploy (Ready)
- Production build optimization
- Environment configuration
- Password protection capability

## Development

### Running Tests
```bash
pnpm test
```

### Linting
```bash
pnpm lint
```

### Type Checking
```bash
pnpm type-check
```

## Deployment

The site is optimized for deployment on Vercel:

```bash
# Install Vercel CLI
pnpm i -g vercel

# Deploy
vercel
```

For password protection, set the `ARCH_SITE_PASSWORD` environment variable in your deployment platform.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Technical Stack

- **Frontend**: Next.js 15, React 18, TypeScript, Tailwind CSS
- **AI/LLM**: OpenAI GPT-4, CopilotKit
- **Diagrams**: Mermaid.js, D2
- **Deployment**: Vercel, AWS

## License

This project is proprietary and confidential. All rights reserved.

## Contact

Ahmed Khan - [ahmedkhan25@gmail.com](mailto:ahmedkhan25@gmail.com) - [ahmedkhan-ai.com](https://www.ahmedkhan-ai.com)

---

© 2025 LegalDoc AI. Prepared for investor preview.