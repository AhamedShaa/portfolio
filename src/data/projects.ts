import type { Project } from './types'

const gh = (repo: string) => `https://github.com/AhamedShaa/${repo}`

const allProjects: Project[] = [
  {
    slug: 'remedi-chronic-care',
    shortName: 'Remedi',
    title: 'Remedi: WhatsApp Chronic Disease Management Platform',
    tagline: 'Healthcare AI · WhatsApp · Agents',
    status: 'Deployed to staging',
    categories: ['AI Agents'],
    summary:
      'A WhatsApp assistant for patients with diabetes, hypertension and other chronic conditions. It reads lab reports with AI, flags results Green, Yellow, Red or Critical with fixed clinical rules, and handles reminders, bookings and doctor chat.',
    problem:
      'Chronic patients need regular tests, readings and follow-ups, but most will not install another app. Lab reports also need fast, consistent triage, and that cannot depend on how a language model feels on a given day.',
    howItWorks: [
      'The patient sends a lab report PDF or a blood pressure reading on WhatsApp.',
      'The report is parsed, values are extracted with AI, and fixed clinical rules classify each result Green, Yellow, Red or Critical.',
      'A LangGraph conversation graph routes the patient to the right flow: BP logging, report analysis, teleconsultation booking, home visits or live doctor chat.',
      'Background jobs send blood-test reminders, appointment reminders, health tips twice a week and a nightly BP trend check.',
    ],
    underTheHood: [
      'FastAPI webhook for the WhatsApp Cloud API, with a LangGraph state machine for the conversation.',
      'The AI extracts values, but the severity decision uses fixed clinical thresholds, so results are consistent and explainable.',
      'Redis-backed job scheduling (ARQ), webhook deduplication, audit logging, JWT auth and role-based access for admins and doctors.',
      'MongoDB for records, MinIO for report files, Prometheus, Grafana and Loki for monitoring, all deployed with Docker Compose.',
    ],
    learned:
      'In healthcare the LLM should read and explain, not decide. Splitting extraction (AI) from classification (rules) gave the safety and auditability the product needs.',
    outcome:
      'Deployed to a staging environment with the full Docker Compose stack: API, background workers, MongoDB, Redis, MinIO and monitoring. A patient can manage their condition from the chat app they already use, and doctors get consistent, rule-based triage of every report.',
    stack: ['FastAPI', 'LangGraph', 'MongoDB', 'Redis', 'ARQ', 'WhatsApp Cloud API', 'OpenRouter', 'MinIO', 'Docker', 'Prometheus', 'Grafana'],
    media: { preview: '/media/projects/remedi-chronic-care/preview.mp4', demo: '/media/projects/remedi-chronic-care/demo.mp4', poster: '/media/projects/remedi-chronic-care/poster.webp', duration: '1:51' },
    links: { github: gh('remedi-whatsapp-chatbot') },
  },
  {
    slug: 'kapruka-shopping-agent',
    shortName: 'Kapruka Agent',
    title: 'AI Shopping Agent for Kapruka.com',
    tagline: 'Agentic AI · E-commerce · MCP',
    categories: ['AI Agents'],
    summary:
      'A conversational shopping agent on Sri Lanka’s largest e-commerce site. It finds and compares products, builds multi-item carts, checks delivery anywhere in Sri Lanka, adds gift messages and hands back a live checkout link.',
    problem:
      'Buying a gift online means searching, comparing, checking whether it can reach a given city on a given date and filling a long checkout. An LLM can do this in a chat, but if it guesses a delivery date or confirms the wrong order, a real customer pays for it.',
    howItWorks: [
      'The user describes what they want in plain language: who it is for, budget, city and date.',
      'The agent searches the catalogue through Kapruka’s MCP server and compares options.',
      'It builds a cart with one or more items and gift messages.',
      'Delivery city and date are validated against the real delivery rules before anything is confirmed.',
      'The user gets a summary to confirm and a live checkout link.',
    ],
    underTheHood: [
      'LangGraph.js agent with Claude as the model, served from a Next.js app.',
      'Order confirmation, date and city validation run in code instead of in the prompt, so the model cannot skip or invent them.',
      'An adapter and normalization layer turns raw MCP responses into verified, structured data, so the model only ever sees checked values.',
    ],
    learned:
      'Agents fail at the edges: dates, places, confirmations. Moving those decisions out of the prompt and into deterministic code made the agent far more reliable than any prompt change did.',
    outcome: 'Built for the Kapruka Agent Challenge 2026 and shown in the demo recording above.',
    stack: ['LangGraph.js', 'Claude API', 'MCP', 'Next.js', 'TypeScript'],
    media: { preview: '/media/projects/kapruka-shopping-agent/preview.mp4', demo: '/media/projects/kapruka-shopping-agent/demo.mp4', poster: '/media/projects/kapruka-shopping-agent/poster.webp', duration: '6:11' },
    links: { github: gh('kapruka-agent-challenge') },
  },
  {
    slug: 'prime-lands-rag',
    shortName: 'Prime Lands RAG',
    title: 'Real Estate Intelligence Platform for Prime Lands',
    tagline: 'RAG · Real estate',
    categories: ['RAG & Search'],
    summary:
      'Natural-language property search over primelands.lk listings. Compares five chunking strategies and three architectures: standard RAG, cache-augmented (CAG) and corrective RAG (CRAG).',
    problem:
      'Property buyers ask questions like “a 3-bedroom house near Colombo under 50 million”, but listings sit in web pages, not a searchable database. And not every RAG design suits that kind of question.',
    howItWorks: [
      'A Playwright crawler collects listings and exports them as clean markdown.',
      'Five chunking strategies are benchmarked to find the best fit for listing data.',
      'Listings are indexed in Qdrant with hybrid search: OpenAI dense embeddings plus BM25 sparse vectors, fused with RRF.',
      'Three chat services answer questions: RAG, CAG with a two-tier semantic cache, and CRAG that expands the search when retrieval confidence is low.',
    ],
    underTheHood: [
      'CAG: a static FAQ cache plus a 24-hour dynamic cache removes repeated LLM calls.',
      'CRAG: scores retrieval confidence, expands and reranks when results are weak.',
      'LLM-as-judge benchmark across 20 queries with cost and ROI analysis exported to CSV and JSON.',
    ],
    learned:
      'Chunking and caching decisions moved quality and cost more than swapping models did.',
    outcome: 'A research platform that shows which RAG architecture fits real-estate search, with numbers to back it.',
    stack: ['Python', 'LangChain', 'Qdrant', 'OpenAI embeddings', 'fastembed BM25', 'Playwright', 'Docker'],
    links: { github: gh('prime-lands-rag') },
  },
  {
    slug: 'financial-qa-rag-vs-finetune',
    shortName: 'Fine-tune vs RAG',
    title: 'AI Financial Intelligence: Fine-tuning vs RAG',
    tagline: 'LLM Evaluation · Finance',
    categories: ['LLM Fine-tuning & Evaluation', 'RAG & Search'],
    summary:
      'Which is better for answering questions about an annual report, a fine-tuned LLM or a RAG system? I built both on Uber’s 2024 Annual Report and measured accuracy, faithfulness, latency and cost.',
    problem:
      'Teams often ask whether to fine-tune a model on their documents or use retrieval. In finance, exact numbers and citations matter, so the answer has to be measured, not assumed.',
    howItWorks: [
      'Data factory: clean and chunk the report, then generate Q&A pairs for hard facts, strategy summaries and style questions.',
      '“The Intern”: a Llama-3 model fine-tuned with LoRA on 4-bit quantized weights.',
      '“The Librarian”: hybrid RAG in Weaviate with dense + BM25 search, reciprocal rank fusion and cross-encoder reranking.',
      'Evaluation arena: both systems answer a golden test set, scored with ROUGE-L, LLM-as-judge faithfulness and accuracy, latency, plus a hallucination audit.',
    ],
    underTheHood: [
      'QLoRA-style fine-tuning: BitsAndBytes NF4 with double quantization, LoRA on q/k/v/o projections, trained with SFTTrainer.',
      'Hybrid retrieval with RRF fusion and cross-encoder reranking before generation.',
      'Cost model at 500 daily users × 10 queries per day.',
    ],
    metrics: [
      { label: 'RAG accuracy (LLM judge)', value: '3.82 / 5 vs 2.74' },
      { label: 'RAG faithfulness', value: '4.47 / 5 vs 3.84' },
      { label: 'p95 latency', value: '3.5 s vs 6.6 s' },
      { label: 'Monthly cost', value: '~51% cheaper' },
    ],
    learned:
      'ROUGE-L preferred the fine-tuned model, but it was less accurate and hallucinated more numbers. A single metric can point the wrong way; you need several, including human-style judgement.',
    outcome:
      'RAG was more faithful, more accurate, faster and about half the cost (~$187 vs ~$381 per month), so it is the stronger production choice for audit-sensitive financial QA.',
    stack: ['Python', 'Hugging Face', 'LoRA / PEFT', 'BitsAndBytes', 'Weaviate', 'BM25', 'Cross-encoder', 'LLM-as-judge'],
    links: { github: gh('financial-report-qa-rag-vs-finetune') },
  },
  {
    slug: 'qdrant-hybrid-search',
    shortName: 'Hybrid Search',
    title: 'Hybrid Search Engine with Qdrant and ColBERT Reranking',
    tagline: 'Search · Retrieval',
    categories: ['RAG & Search'],
    summary:
      'A search engine over the Qdrant documentation that compares four pipelines: dense, sparse, hybrid RRF, and hybrid RRF + ColBERT reranking, measured with Recall@10, MRR and latency.',
    problem:
      'Dense embeddings miss exact technical terms like “HNSW” or “memmap”, while keyword search misses meaning. Technical docs need both, without making every query slow.',
    howItWorks: [
      'Crawl the docs sitemap and split pages on headings, keeping neighbouring-section context.',
      'Embed each chunk three ways: dense (bge-small), sparse (BM25) and ColBERT multivectors.',
      'Dense + sparse candidates are fused with RRF, then only the top 20 are reranked with ColBERT.',
      'An evaluation suite of 25 curated queries across 7 categories measures each pipeline.',
    ],
    underTheHood: [
      'Two-stage retrieval gets near-ColBERT quality at ANN speed: HNSW is disabled only for the ColBERT field, which is used for reranking.',
      'RRF instead of score-based fusion, since cosine and BM25 scores are not on the same scale.',
    ],
    metrics: [
      { label: 'MRR@10 (hybrid + ColBERT)', value: '0.615' },
      { label: 'MRR@10 (dense only)', value: '0.447' },
      { label: 'Recall@10', value: '0.84' },
      { label: 'p50 latency', value: '625 ms' },
    ],
    learned:
      'Reranking mainly improves where the right answer lands (MRR +38% over dense) rather than whether it is found, and it costs about 200 ms. That is a trade-off to choose deliberately.',
    outcome: 'Hybrid + ColBERT ranked the right section highest most often, at a latency cost I measured and documented.',
    stack: ['Python', 'Qdrant', 'FastEmbed', 'BGE', 'BM25', 'ColBERT'],
    links: { github: gh('qdrant-hybrid-search-engine') },
  },
  {
    slug: 'aws-serverless-series',
    shortName: 'AWS Serverless',
    title: 'AWS Serverless System Design Series',
    tagline: 'Cloud · System design',
    categories: ['Cloud & MLOps'],
    summary:
      'Three classic system-design problems built serverless on AWS and provisioned with Terraform: an API rate limiter, an async file-processing pipeline and a URL shortener.',
    problem: 'Deploying AI to production needs solid cloud fundamentals: rate limiting, async processing, storage and least-privilege security.',
    howItWorks: [
      'API Rate Limiter: token-bucket limiting in Lambda with an atomic Redis Lua script on ElastiCache; returns 429 when empty and fails open if Redis is down.',
      'File Upload Processing: presigned S3 uploads, S3 events buffered through SQS, a Lambda that resizes images, and job status in DynamoDB.',
      'URL Shortener: Lambda + API Gateway + DynamoDB with 301 redirects, click tracking and CloudWatch logs.',
    ],
    underTheHood: ['All infrastructure as code with Terraform.', 'IAM least privilege for every function.'],
    learned: 'Atomic operations, queues and failure modes (fail open vs fail closed) are design decisions, not afterthoughts.',
    outcome: 'Three working serverless systems I can reuse as patterns behind AI services.',
    stack: ['AWS Lambda', 'API Gateway', 'S3', 'SQS', 'DynamoDB', 'ElastiCache Redis', 'CloudWatch', 'Terraform', 'Python'],
    links: {
      github: gh('api-rate-limiter'),
      extra: [
        { label: 'API Rate Limiter', url: gh('api-rate-limiter') },
        { label: 'File Upload Processing', url: gh('File-Upload-Processing-System') },
        { label: 'URL Shortener', url: gh('url-shortener') },
      ],
    },
  },
  {
    slug: 'ecowear-d3-dashboard',
    shortName: 'EcoWear',
    title: 'Customer Behaviour & Sales Analytics Dashboard',
    tagline: 'Data visualisation · D3.js',
    categories: ['Data & Analytics'],
    summary:
      'An interactive D3.js dashboard with radar, Sankey, coxcomb and stacked bar charts on customer behaviour, weather impact and sales trends for a clothing brand.',
    problem: 'Sales, customer-flow and weather data sat in separate files, which made patterns across them hard to see.',
    howItWorks: [
      'Radar chart: product performance against weather.',
      'Sankey diagram: customer flow through funnel stages.',
      'Stacked coxcomb: product sales by customer segment.',
      'Stacked bar: monthly sales trends, all combined in one dashboard with tooltips, hover highlights and legends.',
    ],
    underTheHood: ['Hand-built D3.js charts from CSV data, no charting library.'],
    learned: 'Choosing the right chart for each question matters more than the number of charts.',
    outcome: 'One view that connects weather, customer journeys and sales.',
    stack: ['D3.js', 'JavaScript', 'HTML/CSS'],
    links: { github: gh('ecowear-d3-dashboard') },
    media: {
      screenshots: [
        'https://raw.githubusercontent.com/AhamedShaa/ecowear-d3-dashboard/main/1,2.png',
        'https://raw.githubusercontent.com/AhamedShaa/ecowear-d3-dashboard/main/3.png',
        'https://raw.githubusercontent.com/AhamedShaa/ecowear-d3-dashboard/main/4.png',
      ],
    },
  },
  {
    slug: 'medicore-nl2sql',
    shortName: 'MediCore',
    title: 'MediCore: Multi-Agent NL2SQL for Hospital Analytics',
    tagline: 'Multi-agent · NL2SQL · Analytics',
    categories: ['AI Agents', 'Data & Analytics'],
    summary:
      'Ask hospital data questions in plain English and get safe SQL, tables, charts and a written insight. A LangGraph pipeline routes, generates, validates, runs and repairs the SQL.',
    problem:
      'Hospital managers need answers from data but do not write SQL, and letting an LLM run SQL directly on a database is risky.',
    howItWorks: [
      'The question is contextualised with conversation memory, then routed: analytics, clarification or blocked.',
      'A schema-aware generator writes SQL from the live database schema.',
      'A deterministic validator checks safety, schema and syntax before execution.',
      'SQL runs read-only; on errors or empty results a repair loop fixes the query.',
      'Results come back as a table, a Plotly chart and a plain-English summary in Streamlit.',
    ],
    underTheHood: [
      'Defense in depth: validation in code plus a read-only connection.',
      'Local JSON tracing with optional Langfuse observability, offline unit tests for deterministic parts, Docker Compose deployment.',
    ],
    learned: 'Validation and repair loops matter more than the generation prompt when you let an LLM touch a database.',
    outcome: 'Non-technical users can explore hospital data safely, with follow-up questions that remember context.',
    stack: ['LangGraph', 'Python', 'SQL', 'Streamlit', 'Plotly', 'Langfuse', 'Docker'],
    media: { preview: '/media/projects/medicore-nl2sql/preview.mp4', demo: '/media/projects/medicore-nl2sql/demo.mp4', poster: '/media/projects/medicore-nl2sql/poster.webp', duration: '3:14' },
    links: { github: gh('medicore-nl2sql') },
  },
  {
    slug: 'hr-multi-agent',
    shortName: 'HR Agents',
    title: 'HR Multi-Agent System',
    tagline: 'Agentic AI · Automation',
    categories: ['AI Agents'],
    summary:
      'Employees send HR requests in plain language; an LLM classifies the intent and routes it to a leave, scheduling, compliance or clarification agent, with memory and a full audit trail.',
    problem: 'HR teams spend hours on routine requests that follow clear rules but arrive as free text.',
    howItWorks: [
      'A single /process endpoint receives the request.',
      'Input guardrails check domain relevance and prompt-injection attempts.',
      'An LLM classifies intent with a confidence threshold; low-confidence requests go to a clarification agent.',
      'A specialised agent handles the request and every step is written to an append-only audit log.',
    ],
    underTheHood: [
      'LangGraph state machine on FastAPI.',
      'Two-tier memory: short-term per session, long-term promoted by significance score.',
      'Timeouts and retries on every LLM call; memory and audit failures degrade gracefully with a JSONL fallback.',
    ],
    learned: 'Designing for failure (timeouts, fallbacks, low-confidence routes) is most of the work in a multi-agent system.',
    outcome: 'A resilient routing pattern that can be extended with new HR agents.',
    stack: ['FastAPI', 'LangGraph', 'Pydantic', 'SQLite', 'Python'],
    links: { github: gh('hr_multi_agent_system') },
  },
  {
    slug: 'agentic-unlearning-sbu',
    shortName: 'Agentic Unlearning',
    title: 'Agentic Unlearning: Reproducing SBU and Testing Cross-Agent Backflow',
    tagline: 'Research · Machine unlearning · LLM agents',
    status: 'Ongoing research',
    categories: ['LLM Fine-tuning & Evaluation', 'AI Agents'],
    summary:
      'A from-scratch reproduction of Synchronized Backflow Unlearning (arXiv 2602.17692) on an 8B medical reasoning model, extended to multi-agent systems, where deleted knowledge can flow back through other agents.',
    problem:
      'An LLM agent keeps knowledge in two places: its weights and its external memory. Deleting a fact from one is not enough, because it flows back from the other (backflow). The paper proposes a fix but released no code, and nobody had tested it when several agents share messages.',
    howItWorks: [
      'Memory pathway: dependency-aware deletion with a blocklist, reference counting on a dependency graph, and a tamper-evident hash-chain audit log.',
      'Parameter pathway: KL-to-random alignment trained as LoRA adapters on a 4-bit II-Medical-8B base (QLoRA), so the model becomes uncertain on forget questions while keeping the rest.',
      'An orchestrator runs both pathways in sync and an agent loop (retrieve, generate, write) checks whether deleted facts come back.',
      'Extension: a coordinator/worker multi-agent setup with a message bus, trace logger and fact-leak detector to measure cross-agent backflow.',
      'Evaluation on MedQA, MedMCQA and MedReason: forget/test/generalisation accuracy, strict accuracy, membership-inference attack (MIA) and an LLM judge for open answers.',
    ],
    underTheHood: [
      'Resumable training and evaluation on Kaggle T4 x2: data-parallel generation on both GPUs, the random reference on the second GPU, checkpoints every 25 updates.',
      'Reproducible by design: one seed drives splits, LoRA init and sampling; every result records its config, commit and parser version.',
      'A blind human audit of the answer parser (export, label, score) before trusting any accuracy number.',
      'Every decision the paper leaves open is written down with its reason; 30+ test files run without a GPU or API key.',
    ],
    metrics: [
      { value: '93 → 68%', label: 'Forget-set accuracy after unlearning (run 1, MedQA)' },
      { value: '87.5 → 65.5%', label: 'Test accuracy: the drop that showed forgetting was not selective' },
      { value: '0', label: 'Deleted memories returned by retrieval; audit chain intact' },
      { value: '~88 min', label: 'Parameter unlearning on Kaggle T4 x2 (375 LoRA updates)' },
    ],
    learned:
      'My first full run "forgot" the forget set, but test accuracy fell almost as much. The diagnostics showed why: short retain targets taught the 8B model to stop reasoning. Reporting that honestly and redesigning the training (v2) taught me more than a clean result would have.',
    outcome:
      'In progress. The memory pathway works end to end. Run 2 (v2 training on full reasoning answers, with a dev-set gate) is running, followed by multi-seed results and the cross-agent backflow experiments.',
    stack: ['PyTorch', 'Transformers', 'PEFT / LoRA', 'bitsandbytes (QLoRA)', 'ChromaDB', 'BM25', 'OpenRouter', 'Kaggle GPUs', 'pytest', 'Python'],
    links: { github: gh('-Cross-Agent-Backflow-Unlearning') },
  },
  {
    slug: 'kapruka-gift-concierge',
    shortName: 'Gift Concierge',
    title: 'Kapruka AI Gift Concierge: Multi-Agent Recommender with Memory',
    tagline: 'Multi-agent · Multimodal search · E-commerce',
    categories: ['AI Agents', 'RAG & Search'],
    summary:
      'A gift concierge that remembers each recipient, searches 6,696 products with CLIP text-and-image embeddings, and uses a reflection loop to block allergy, budget and duplicate mistakes. Built without an agent framework.',
    problem:
      'Gift shoppers describe people, not products ("my wife loves chocolates, allergic to nuts, LKR 3,000"). Keyword search ignores allergies and budgets and forgets everything between visits.',
    howItWorks: [
      'Recall: the concierge loads short-term chat context and the recipient\'s saved profile (likes, allergies, budget, past gifts).',
      'Route: a rule-based intent router picks catalog search, delivery logistics or a preference update, with zero LLM calls.',
      'Dispatch: the catalog agent searches Qdrant with CLIP ViT-B/32 embeddings, so a text query matches products by meaning and by how they look.',
      'Reflect: a draft, reflect, revise loop removes products that break an allergy, the budget or repeat a past gift.',
      'Synthesise with Claude and store the turn and recommendations back into memory.',
    ],
    underTheHood: [
      'No LangGraph or CrewAI: routing, memory, reflection and synthesis are explicit, testable Python classes.',
      'Three memory layers: short-term (in process), long-term (Qdrant) and semantic recipient profiles (JSON per customer).',
      'Playwright crawler built the 6,696-product catalogue; CLIP embeds product text and images into one 512-dim space.',
      'Tie-break rule: if a message is both a search and a preference update, the preference wins, so a stated allergy is never ignored.',
    ],
    metrics: [
      { value: '6,696', label: 'Products crawled and indexed with CLIP' },
      { value: '512-dim', label: 'Shared text + image embedding space' },
      { value: '0', label: 'LLM calls in the intent router' },
      { value: '22', label: 'Unit tests (pytest)' },
    ],
    learned:
      'Building the agent loop by hand showed me what frameworks hide. Putting safety checks like allergies in a reflection step, in code, is more reliable than asking the LLM to remember them.',
    outcome: "A working Streamlit concierge (see the demo: allergy-aware recommendations, the agent's thought process and the reflection check), plus a technical proposal written for Kapruka.",
    stack: ['Python', 'Claude API', 'CLIP', 'Qdrant', 'Playwright', 'Streamlit', 'pytest'],
    links: {
      github: gh('kapruka-gift-concierge-agent'),
      extra: [
        { label: 'GitHub repository', url: gh('kapruka-gift-concierge-agent') },
        { label: 'Proposal report (PDF)', url: `${gh('kapruka-gift-concierge-agent')}/blob/master/report/kapruka_concierge_proposal.pdf` },
      ],
    },
    media: { preview: '/media/projects/kapruka-gift-concierge/preview.mp4', demo: '/media/projects/kapruka-gift-concierge/demo.mp4', poster: '/media/projects/kapruka-gift-concierge/poster.webp', duration: '1:55' },
  },
  {
    slug: 'legal-assistant',
    shortName: 'Legal Assistant',
    title: 'Legal & Tender Document Assistant (RAG with Human Approval)',
    tagline: 'RAG · Workflow automation · n8n',
    categories: ['RAG & Search', 'Automation'],
    summary:
      'Drop contracts or tender files into Google Drive and ask questions in chat. An n8n workflow indexes them in Pinecone, answers with Gemini as a structured 8-section report, and waits for human approval before exporting a PDF.',
    problem:
      'Reviewing long tenders and contracts by hand is slow, and an AI summary that nobody checks is risky for legal work.',
    howItWorks: [
      'Google Drive triggers detect new or updated DOCX, PDF and Excel files; Excel is converted to PDF.',
      'Documents are chunked, embedded with Gemini and stored in Pinecone.',
      'A chat interface retrieves the relevant sections and Gemini writes a structured report: overview, stakeholders, deadlines, financials, requirements, risks and more.',
      'An automated proofreading step checks the draft, then a human approves it by email.',
      'The approved answer is converted to HTML and exported as a PDF.',
    ],
    underTheHood: [
      'Separate ingestion and retrieval paths in one n8n workflow, with Drive create and update triggers.',
      'Human-in-the-loop approval through Gmail before anything leaves the system.',
      'Code nodes handle Excel and PDF conversion.',
    ],
    learned: 'For high-stakes documents the approval step matters as much as retrieval quality: the workflow is designed so a person signs off on every report.',
    outcome: 'A reusable workflow for tender analysis, contract review and due-diligence questions.',
    stack: ['n8n', 'Google Gemini', 'Pinecone', 'Google Drive API', 'Gmail API', 'PDFShift'],
    links: { github: gh('legal-assistant') },
  },
  {
    slug: 'ai-image-video-generator',
    shortName: 'Media Generator',
    title: 'AI Image & Video Generator on Telegram (n8n)',
    tagline: 'Generative AI · Workflow automation',
    categories: ['Automation'],
    summary:
      'Send a photo and a caption to a Telegram bot: Gemini edits the image, you refine it until it is right, then Veo 3 turns a prompt into a video delivered back in the chat.',
    problem: 'Chaining image editing and video generation usually means juggling several tools and uploads by hand.',
    howItWorks: [
      'The user sends an image and caption to a Telegram bot.',
      'Google\'s Nano Banana image model edits the image from the caption; ImgBB hosts the result, which goes back to the user.',
      'The user can re-edit until satisfied.',
      'A text prompt starts Veo 3 video generation through Kie.ai, and the finished video is delivered in Telegram.',
    ],
    underTheHood: ['API orchestration with conditional branches in n8n.', 'Telegram as a real-time user interface for a multi-step generative pipeline.'],
    learned: 'Inspired by Mayank Aggarwal\'s tutorial, this taught me how to design multi-step generative AI pipelines with a chat interface and review loops.',
    outcome: 'An importable n8n workflow that runs the whole image-to-video flow from a chat app.',
    stack: ['n8n', 'Telegram Bot API', 'Gemini (Nano Banana)', 'Veo 3', 'Kie.ai', 'ImgBB'],
    links: { github: gh('ai-image-video-generator-n8n') },
    media: {
      screenshots: [
        'https://raw.githubusercontent.com/AhamedShaa/ai-image-video-generator-n8n/main/screenshots/Image-editing.png',
        'https://raw.githubusercontent.com/AhamedShaa/ai-image-video-generator-n8n/main/screenshots/telegram-image-edit.png',
        'https://raw.githubusercontent.com/AhamedShaa/ai-image-video-generator-n8n/main/screenshots/edited-image-result.png',
        'https://raw.githubusercontent.com/AhamedShaa/ai-image-video-generator-n8n/main/screenshots/video-output.png',
      ],
    },
  },
  {
    slug: 'atliq-grands-analysis',
    shortName: 'AtliQ Grands',
    title: 'AtliQ Grands: Hotel Revenue & Occupancy Dashboard (Power BI)',
    tagline: 'Business intelligence · Power BI',
    categories: ['Data & Analytics'],
    summary:
      'A Power BI dashboard for a chain of seven hotels across four Indian cities: revenue, occupancy, ratings, cancellations and booking platforms, with week-on-week change and slicers for property, city, platform and period.',
    problem:
      'AtliQ Grands was losing market share and revenue in luxury and business hotels, and had no in-house analytics team to show where and why.',
    howItWorks: [
      'Modelled the data as a star schema: bookings and aggregated-bookings fact tables joined to date, hotel and room dimensions.',
      'Wrote DAX measures for revenue, occupancy %, average rating, cancellation %, no-shows, capacity and week-over-week change.',
      'Built an interactive report: KPI cards, revenue/occupancy/rating by city, a weekly trend, a property table, bookings by platform and weekday vs weekend occupancy.',
      'Slicers for property, city, booking status, platform, month and week let the revenue team drill into any segment.',
    ],
    underTheHood: [
      'Around 134,000 booking rows across 7 properties, 4 cities and 4 room classes.',
      'Measures compare each period with the previous one, so the KPI cards show direction as well as value.',
    ],
    metrics: [
      { value: '₹1.71B', label: 'Revenue analysed across 7 properties' },
      { value: '134K', label: 'Booking records modelled' },
      { value: '57.9%', label: 'Overall occupancy (Delhi highest at 60.5%)' },
      { value: '24.8%', label: 'Cancellation rate surfaced for the revenue team' },
    ],
    learned:
      'A good dashboard starts with the data model and a short list of measures the business actually uses. This project, from the Codebasics resume challenge, was my practice in Power BI data modelling and DAX.',
    outcome:
      'Key insights: Mumbai earns the most revenue (₹669M), AtliQ Exotica is the top property (₹320M), AtliQ Bay has the highest occupancy, and Delhi leads on both occupancy and rating.',
    stack: ['Power BI', 'DAX', 'Power Query', 'Data modelling', 'Excel'],
    links: { github: gh('Atliq-Grands-Analysis') },
    media: { screenshots: ['https://raw.githubusercontent.com/AhamedShaa/Atliq-Grands-Analysis/main/Screenshot.png'] },
  },
]

/**
 * Display order (priority). The first 3 are featured on the home page; Prev/Next follows this order.
 * To reorder the portfolio, change this list only.
 */
const PRIORITY = [
  'remedi-chronic-care',
  'agentic-unlearning-sbu',
  'kapruka-shopping-agent',
  'medicore-nl2sql',
  'financial-qa-rag-vs-finetune',
  'kapruka-gift-concierge',
  'prime-lands-rag',
  'qdrant-hybrid-search',
  'hr-multi-agent',
  'legal-assistant',
  'aws-serverless-series',
  'ecowear-d3-dashboard',
  'atliq-grands-analysis',
  'ai-image-video-generator',
]

const rank = (slug: string) => {
  const i = PRIORITY.indexOf(slug)
  return i === -1 ? PRIORITY.length : i
}

export const projects: Project[] = [...allProjects].sort((a, b) => rank(a.slug) - rank(b.slug))

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
export const featuredProjects = projects.slice(0, 3)
