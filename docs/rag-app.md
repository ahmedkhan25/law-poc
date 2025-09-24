Overview and Objectives

The first initiative is to develop a Retrieval-Augmented Generation (RAG) chat agent for the City of Olympia. This MVP (Minimum Viable Product) will allow users (e.g. city planners, officials, or community members) to ask natural-language questions about local climate risks and plans, and receive answers grounded in the city’s own documents. The agent aligns with Ecoheart’s mission by emphasizing ethical AI (transparent, non-biased responses), city data ownership (keeping data in-house and secure), and actionable insights on climate risks (providing helpful information and suggestions, not just raw data). By focusing on Olympia’s context, the agent can help decision-makers navigate reports and plans effectively, demonstrating the value of Ecoheart’s approach.

Key Goals:

Trustworthy Answers from City Data: Ensure all chatbot responses are backed by the City’s official documents and data, minimizing hallucinations. The agent will cite or reference sources (e.g. document names or sections) to maintain transparency.

Ethical and Inclusive AI: Develop the system to adhere to ethical guidelines – for instance, avoiding biases, respecting privacy, and being transparent about its limitations. The AI should refrain from policy advice beyond the data and clearly indicate uncertainty when needed.

City-Controlled Data: The knowledge base (corpus of documents and embeddings) will be hosted under city/Ecoheart control (no unauthorized third-party sharing), preserving data ownership and confidentiality for any non-public documents.

Actionable Climate Insights: Frame outputs to highlight risks and possible actions. For example, rather than just quoting a report, the agent might summarize what areas are at high flood risk and note what interventions are proposed, pointing users toward relevant plans or contacts for follow-up.

Corpus and Data Preparation

The core knowledge base will consist of 100+ city planning and climate documents (PDFs, reports, plans), with an initial focus on the City of Olympia Climate Risk and Vulnerability Assessment. These documents contain detailed research on current hazards and future projections for Olympia, covering topics like extreme heat events, flooding, sea level rise, wildfire risk, and more. By ingesting this corpus, the chatbot can draw on the same information city staff use, but deliver it in a convenient Q&A format.

To prepare the data:

Document Ingestion: We will collect and digitize all relevant PDFs (e.g. climate conditions report, adaptation plans, hazard mitigation plans, infrastructure reports). Each document will be converted to text and split into chunks for indexing.

Chunking Strategy: We will split documents into semantically coherent chunks (for example, ~300–500 words per chunk) so that each chunk contains a complete thought or section. Overlap or intelligent splitting (e.g. by headings or paragraphs) will ensure important context isn’t lost between chunks. This allows the retriever to grab the most relevant pieces of text for a query.

Metadata Tagging: Each chunk will be tagged with metadata such as the document title, publication date, section heading, and keywords (e.g. “flooding,” “wildfire,” “emissions”) to improve search relevance. For instance, a chunk from the 2023 Climate Conditions Report might carry tags like source:ClimateConditions2023, hazard:flooding, page:12 for traceability.

Vector Store Indexing: Using an open-source vector database (for example, FAISS or Chroma), we will embed each text chunk into a high-dimensional vector and store the vectors. This vector store will enable similarity search: when the user asks a question, the system finds which chunks of text are most relevant. By keeping this index local or on a city-controlled server, we maintain data ownership.

LLM Integration and Prompt Design

With the knowledge base ready, the chat agent uses a Retrieval-Augmented Generation architecture:

User Query Understanding: A user asks a question (e.g. “What are the projected sea-level rise impacts in Olympia by 2050?”). The query is embedded into a vector using the same embedding model as the documents.

Relevant Document Retrieval: The system performs a vector similarity search in the document index to find the top relevant chunks (e.g. a section of the climate report discussing sea level rise projections). Those chunks (with source metadata) are retrieved as reference context.

Augmented Prompt Construction: The agent builds a prompt for the Large Language Model (LLM) that includes a brief instruction (to ensure the answer stays focused and ethical), the user’s question, and the retrieved context passages. For example, the prompt might say: “You are an AI assistant helping City of Olympia with climate risk questions, using provided city documents. Answer using the data below and cite the source. Data: [<<insert relevant document text>>] User question: ...”

LLM Generates Answer: The LLM (such as GPT-4 or a fine-tuned Llama-2 variant) produces a concise answer to the question, integrating details from the retrieved text. It will be instructed to include citations or references to the document snippets it used (e.g. “According to the Climate Risk Assessment, sea level in Olympia could rise by X feet by 2050...”).

Return Answer with Sources: The final answer, with in-text citations or a source list, is shown to the user. This lets the user verify information back in the source documents if desired. The agent might also provide a link or reference to the full document or section for deeper reading.

Eco-Aligned Prompting: The prompt templates will be crafted to align with Ecoheart’s values. For instance, the system role instruction can reinforce that the AI’s tone should be helpful, factual, and oriented toward solutions. It will also remind the AI to consider the human and environmental context – e.g. highlighting equity or sustainability aspects if relevant to the question – and to avoid any disallowed content or speculation beyond the data. By encoding these ethical guidelines at the prompt level, we steer the model to be transparent (always citing sources), cautious (acknowledging uncertainty or data limitations), and action-focused (suggesting practical next steps or pointing to resources when applicable).

Ethical and Data Governance Considerations

Building an ethical AI assistant is paramount:

Privacy & Security: All processing of city documents will occur in a secure environment. If using a cloud LLM via API during the MVP, we will ensure no sensitive data is sent in prompts. Ideally, using an open-source LLM hosted securely for the City would keep the entire pipeline self-contained. User queries and chat logs will be stored only with necessary metadata for improvement and auditing, subject to city approval.

Bias and Fairness: The content largely comes from city-approved documents, which reduces misinformation. However, the team will review outputs to check for any biased or insensitive language. The AI should handle questions from all community members respectfully and help all populations (for example, if asked about impacts on vulnerable neighborhoods, it should answer with empathy and data).

Transparency & Explainability: Beyond just citing sources, the UI could allow users to click on a citation to see the original document excerpt, enhancing trust. We will maintain logs of the AI’s reasoning (even if hidden by default) so developers can trace how an answer was formed if needed. In demos, we can even showcase a “Why did the AI say this?” feature – for example, revealing which keywords in the query matched certain documents, to illustrate that the AI isn’t a mysterious black box but rather an informed searcher and summarizer.

City Data Ownership: All the curated data and embeddings remain the property of the City/Ecoheart partnership. We will also establish a process for updating the knowledge base (e.g. when new climate reports or city plans are published) so the AI’s information stays current and the city retains control over what information is included or excluded.

User Interface & Demo Experience

We will create a lightweight web-based chat UI to demonstrate the agent. Simplicity and clarity are the focus, given this is for investor demos and early user feedback:

Clean Chat Interface: A single-page web application (HTML/React or Streamlit-style) with a chat transcript view. The user enters questions in an input box and receives the AI’s responses in a chat bubble format. We’ll use a clean design with the city or Ecoheart color scheme, and include the project name or logo for branding.

Source Display and Transparency: Under each answer, the interface will display a small “Sources” section or footnotes indicating which documents and sections the answer is drawn from. For example, an answer about flooding might show Sources: Climate Conditions Report (p.18). Users (and investors watching the demo) can click a source to open the document or an excerpt. This reinforces the idea that the AI is augmenting human knowledge, not replacing it, and builds trust in the answers.

Conversational Flow: The chat agent will support follow-up questions within the same conversation. We will implement basic conversation memory – for example, if the user asks “How about sea level rise impacts on infrastructure?” after the previous question, the agent can use context from the prior Q&A to understand “how about” refers to the earlier topic. However, we’ll also include a “Reset” button to start a fresh session for a new topic, which is useful in demos to cleanly separate scenarios.

Explainability Features: Optionally, for demo purposes, we might include a toggle to show “Analysis” or “Thought process” (an explanation of what the AI is doing under the hood). This could display something like: “Searching for ‘sea level rise Olympia infrastructure’… Found 3 relevant documents… Summarizing answer…” in a sidebar. This is mainly to illustrate the RAG approach to non-technical stakeholders, emphasizing the transparency and uniqueness of our solution.

Performance and Responsiveness: To keep the demo snappy, we will aim for sub-2 second retrieval times and quick LLM responses (perhaps by using a moderately sized model or caching answers to common questions). A loading indicator will be shown while the AI is thinking, and we’ll ensure the interface is mobile-responsive in case the demo is shown on a tablet or projector.

Accessibility and Design: The UI will use clear typography and possibly simple icons (e.g. a document icon next to sources, a warning icon if the AI can’t find an answer). We will avoid clutter – making sure the focus is on the Q&A exchange. Any limitations (like a message if the AI doesn’t know an answer or if a document is outside the corpus) will be explained in plain language.

Development Steps and Timeline

To deliver this MVP chat agent efficiently, we’ll follow a structured plan with iterative milestones:

Data Ingestion & Indexing: Timeline: Week 1-2. Gather the city documents (starting with the Climate Conditions Report and a selection of ~100 PDFs). Write scripts to extract text from PDFs and perform text splitting. Create the vector store and load the embeddings with metadata. Verify that sample queries return relevant chunks (e.g. test a query about “extreme heat” and see if the right report sections come up).

LLM & Retrieval Pipeline: Week 2-3. Set up the backend that handles incoming questions. Implement the embedding of questions and retrieval of context from the vector store. Choose an LLM for generation – initially, possibly a cloud API (for rapid prototyping), with the plan to move to a local model later. Develop the prompt template that concatenates context and question. Test the pipeline end-to-end in a console environment: input some example questions and refine the prompt until the answers are accurate and well-referenced.

Prototype Web UI: Week 3-4. Develop the front-end interface. A simple React app or a minimal Flask web app can serve the chat. Focus on displaying the conversation and sources nicely. At this stage, connect the UI to the backend so that when a user asks a question on the webpage, it calls our pipeline, gets an answer, and renders it. Ensure basic features like resetting the chat and scrolling are working.

Refinement – Ethical & Prompt Tuning: Week 4. Conduct internal testing with the team posing as users. We will pay special attention to whether the AI’s answers are factual and appropriately scoped. Refine the prompt or retrieval parameters if we find issues (e.g. if the AI starts to stray from the documents, we might reduce the length of the answer or add a stricter instruction like “If the answer is not in the documents, say you don’t know”). Also, test for any problematic outputs. Given the climate focus, we’ll ensure the AI remains neutral and informative (for example, not giving policy prescriptions, but rather providing data insights).

Demo Preparation: Week 5. Populate a few example question-answer pairs to demonstrate in investor meetings (for instance, “Q: What areas of Olympia are most vulnerable to sea level rise?” A: ... with a sourced answer, maps or figures referenced). We might integrate a few static visuals (like a chart from a report) if it enriches the demo. Finally, rehearse the flow to be confident in the live performance. Have a backup plan (like screenshots or a video of the chat) in case internet or the live system faces any hiccup during the actual pitch.

By the end of this development cycle, we’ll have a functional MVP: a chat agent that can interactively answer questions about Olympia’s climate risks and plans, demonstrating Ecoheart’s capability to turn complex siloed information into accessible, actionable intelligence. This will not only impress potential investors with a tangible product but also lay the groundwork for expanding to other cities and domains in future phases.