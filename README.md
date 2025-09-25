This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Setup (Demo)

- Create a `.env.local` at the project root with:

```bash
# OpenAI (server-side)
OPENAI_API_KEY=YOUR_OPENAI_KEY

# CopilotKit (public premium license; safe to expose)
NEXT_PUBLIC_CPK_PUBLIC_LICENSE_KEY=ck_pub_42b62b088451b69cc03f53cb507f48da
```

- Start the dev server:

```bash
pnpm dev
```

- Demo endpoints used by Prompt‑RAG POC:
  - `GET /api/prompt-rag/scheduling/toc`
  - `GET /api/prompt-rag/scheduling/actionables`
  - `POST /api/prompt-rag/scheduling/select` body: `{ "query": string, "k"?: number }`
  - Same endpoints for `discovery` instead of `scheduling`.

- CopilotKit runtime is available at `POST /api/copilotkit`. The UI provider is wired in `src/app/components/CopilotProvider.tsx` and wrapped in `src/app/layout.tsx`.

### Notes
- The demo uses provided ToCs in `public/data/scheduling-toc.json` and `public/data/discovery-toc.json`.
- The chat endpoint for Prompt‑RAG: `POST /api/prompt-rag/{doc}/chat` with body `{ "question": string }`.
