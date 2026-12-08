export const profile = {
  name: 'Alavudeen Ahamed',
  shortName: 'Ahamed',
  title: 'AI / ML Engineer',
  /** Rotating titles in the hero */
  roles: ['AI / ML Engineer', 'Agentic AI Developer', 'RAG & Search Engineer', 'LLM Evaluation & Fine-tuning'],
  availability: 'Open to junior AI/ML roles, internships & freelance',
  location: 'Colombo, Sri Lanka · Remote OK',

  heroIntro:
    'I build LLM applications beyond the notebook: AI agents that use tools, RAG pipelines that answer from your data, and the evaluation to check they are right. I care about the boring parts too: validation in code, caching, Docker and AWS.',

  about: [
    'My statistics background shows in how I work: I measure retrieval with Recall and MRR, compare architectures on cost and accuracy, and keep a test set before I trust a model.',
    'Over the last two years I have designed and built more than ten AI projects: a WhatsApp chronic-care platform deployed to staging, working prototypes such as an MCP-based shopping agent and hybrid search engines, a fine-tuning vs RAG study, and ongoing research on unlearning in LLM agents. I am looking for a team where I can take this work into production and keep learning fast.',
  ],

  principles: [
    { title: 'Measured, not guessed', text: 'Every retrieval or model choice comes with numbers: Recall@10, MRR, faithfulness, latency, cost.' },
    { title: 'Guardrails in code', text: 'Critical checks like order confirmation, SQL safety and clinical thresholds run in code, not in prompts.' },
    { title: 'Built to deploy', text: 'Docker, Terraform and AWS from the start, so a project runs on more than my laptop.' },
  ],

  stats: [
    { value: '14', label: 'AI & data projects built', short: 'Projects' },
    { value: '25+', label: 'Certifications', short: 'Certifications' },
    { value: '30+', label: 'Tools & frameworks', short: 'Tools' },
  ],

  education: 'Master of Business Analytics (University of Colombo, in progress) · BSc Mathematics & Statistics (Peradeniya)',
  languages: ['English (Professional)', 'Sinhala (Native)', 'Tamil (Native)'],

  contact: {
    email: 'ahmedshaa49@gmail.com',
    phone: '+94 779848704',
    whatsapp: 'https://wa.me/94779848704',
    linkedin: 'https://www.linkedin.com/in/alavudeenahamed',
    github: 'https://github.com/AhamedShaa',
  },

  /** Public site URL, used for canonical links and social previews. Update after deploying. */
  siteUrl: 'https://alavudeen-ahamed.netlify.app',

  resumePath: '/Alavudeen-Ahamed-AI-ML-Engineer-CV.pdf',
  photo: '/images/profile.webp',

  /** Projects linked in the hero "Recent work" line */
  recentWork: ['remedi-chronic-care', 'agentic-unlearning-sbu', 'kapruka-shopping-agent'],

  extracurricular: 'Badminton since 2010 · University Colors for Badminton (2022)',
}
