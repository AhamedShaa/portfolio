import type { Capability, SkillGroup } from './types'

export const skillGroups: SkillGroup[] = [
  { name: 'AI & Machine Learning', items: ['Machine Learning', 'Deep Learning', 'NLP', 'LLMs', 'Prompt Engineering', 'Model Evaluation', 'TensorFlow / Keras', 'PyTorch', 'Scikit-learn', 'Hugging Face', 'LoRA / QLoRA (PEFT)', 'Machine Unlearning', 'CLIP (multimodal)'] },
  { name: 'Agents & LLM Frameworks', items: ['LangGraph', 'LangChain', 'MCP (Model Context Protocol)', 'Claude API', 'OpenAI API', 'OpenRouter', 'Gemini API', 'Claude Code', 'Langfuse'] },
  { name: 'Search & Retrieval', items: ['RAG', 'Corrective RAG', 'Semantic Search', 'Hybrid Retrieval (Dense + Sparse)', 'ColBERT Reranking', 'Cross-encoders', 'RRF'] },
  { name: 'Languages & Data', items: ['Python', 'TypeScript', 'SQL', 'JavaScript', 'Pandas', 'Power BI (DAX)', 'Excel'] },
  { name: 'Cloud (AWS)', items: ['Lambda', 'API Gateway', 'S3', 'DynamoDB', 'SQS', 'CloudWatch', 'Bedrock', 'ElastiCache'] },
  { name: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'DynamoDB', 'Redis', 'Qdrant', 'Weaviate', 'Pinecone'] },
  { name: 'Backend & Web', items: ['FastAPI', 'Flask', 'Next.js', 'REST APIs', 'Streamlit', 'D3.js'] },
  { name: 'Tools & DevOps', items: ['Git', 'Docker', 'Docker Compose', 'Terraform', 'Linux', 'MLflow', 'n8n', 'Playwright', 'pytest', 'Prometheus', 'Grafana'] },
]

/** Logos/names in the scrolling marquee under the hero */
export const marquee = ['Python', 'PyTorch', 'Hugging Face', 'LangGraph', 'LangChain', 'Claude', 'OpenAI', 'MCP', 'Qdrant', 'Weaviate', 'FastAPI', 'Next.js', 'TypeScript', 'Docker', 'Terraform', 'AWS', 'Redis', 'MongoDB', 'PostgreSQL', 'MLflow', 'n8n']

/** "What I can build" cards — each backed by a real project */
export const capabilities: Capability[] = [
  {
    title: 'AI agents that act through tools',
    description: 'Agents that search, decide and act through tools and APIs, with the risky steps checked in code.',
    bullets: ['LangGraph state machines and multi-agent routing', 'MCP servers and tool calling', 'Guardrails, validation and audit logs'],
    projectSlug: 'kapruka-shopping-agent',
  },
  {
    title: 'RAG and search over your data',
    description: 'Assistants that answer from documents, websites or listings, grounded in what was retrieved.',
    bullets: ['Hybrid dense + sparse retrieval with reranking', 'Chunking experiments, caching and corrective RAG', 'Qdrant, Weaviate, Pinecone'],
    projectSlug: 'prime-lands-rag',
  },
  {
    title: 'LLM evaluation and fine-tuning',
    description: 'Numbers before decisions: which model, which architecture, at what cost.',
    bullets: ['LoRA / QLoRA fine-tuning with Hugging Face', 'Recall, MRR, LLM-as-judge, latency and cost', 'Golden test sets and hallucination audits'],
    projectSlug: 'financial-qa-rag-vs-finetune',
  },
  {
    title: 'Chatbots on WhatsApp and the web',
    description: 'Assistants that live where users already are, backed by a FastAPI service with auth, background jobs and monitoring.',
    bullets: ['WhatsApp Cloud API webhooks', 'Scheduled reminders and background jobs', 'Docker, monitoring and role-based access'],
    projectSlug: 'remedi-chronic-care',
  },
]
