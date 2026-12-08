import type { JourneyItem } from './types'

/** Newest first. Shown as the "Journey" timeline instead of a job-only Experience section. */
export const journey: JourneyItem[] = [
  {
    kind: 'milestone',
    title: 'Built for the Kapruka Agent Challenge 2026',
    org: 'Kapruka.com',
    date: '2026',
    points: ["Built an AI shopping agent on Kapruka's MCP server for the challenge, plus a multi-agent gift concierge proposal with CLIP search and memory."],
    tags: ['LangGraph.js', 'Claude API', 'MCP', 'TypeScript', 'Qdrant'],
    link: '/projects/kapruka-shopping-agent',
  },
  {
    kind: 'education',
    title: 'Master of Business Analytics',
    org: 'University of Colombo',
    date: '2025 – Present',
    location: 'Colombo, Sri Lanka',
    points: ['CGPA 3.66 / 4.00', 'Text Analytics, Big Data Analytics, Predictive Analytics, Information Visualization'],
  },
  {
    kind: 'work',
    title: 'Market Analyst Assistant',
    org: 'UTE CAT',
    date: 'Aug 2024 – Feb 2025',
    location: 'Sri Lanka',
    points: [
      'Analysed import and market data to evaluate demand trends, product competitiveness and customer behaviour for business decisions.',
      'Supported CRM campaigns, customer survey analysis and loyalty reporting, keeping reports accurate and on schedule.',
    ],
    tags: ['Excel', 'Market Analysis', 'CRM', 'Survey Analysis', 'Reporting'],
  },
  {
    kind: 'education',
    title: 'BSc in Mathematics and Statistics',
    org: 'University of Peradeniya',
    date: '2020 – 2024',
    location: 'Peradeniya, Sri Lanka',
    points: ['Probability Theory, Linear Algebra, Regression Analysis, Time Series Analysis, Mathematical Modelling'],
  },
]

const CR = 'https://www.coursera.org/account/accomplishments'
const KK = 'https://engineer.kodekloud.com/certificate-verification'

/** Headline certifications shown as cards in the Journey section. */
export const certifications: JourneyItem[] = [
  { kind: 'certification', topic: 'MLOps', title: '100 Days of MLOps', org: 'KodeKloud', date: 'Oct 2026', link: `${KK}/a24bb5b9-372f-4a30-9b4d-f88adf41b5d9` },
  { kind: 'certification', topic: 'DevOps', title: '100 Days of DevOps', org: 'KodeKloud', date: 'Oct 2026', link: `${KK}/4e20ab62-7beb-469d-a11a-1e91c9017182` },
  { kind: 'certification', topic: 'LLMOps', title: 'AI Engineer Essentials: LLMOps & Agentic Systems', org: 'Zuu Crew AI', date: 'Sep 2026', link: 'https://credsverse.com/credentials/3223abc1-eaf7-4e4c-b7c9-befc21cf1127?preview=1' },
  { kind: 'certification', topic: 'AI Coding Agents', title: 'Claude Code in Action', org: 'Anthropic', date: 'Sep 2026', link: 'https://academy.claude.com/verify/c97853ff484348f9eef43249f2f61c67' },
  { kind: 'certification', topic: 'Vector Search', title: 'Qdrant Essentials', org: 'Qdrant', date: 'Mar 2026', link: 'https://train.qdrant.dev/certificate/QDRANT-66C27763' },
  { kind: 'certification', topic: 'Deep Learning', title: 'Deep Learning: Neural Networks to Sequence Models', org: 'DeepLearning.AI · 4 courses', date: '2025 – 2026', link: `${CR}/records/HJ2C97MO5D8T` },
  { kind: 'certification', topic: 'Deep Learning', title: 'TensorFlow: Advanced Techniques Specialization', org: 'DeepLearning.AI · Coursera', date: 'Nov 2025', link: `${CR}/specialization/KJBC4SNR67CA` },
  { kind: 'certification', topic: 'Generative AI', title: 'Generative AI with Large Language Models', org: 'DeepLearning.AI · Coursera', date: 'May 2025', link: `${CR}/verify/NAQ8CLQV251K` },
  { kind: 'certification', topic: 'Cloud', title: 'AWS Academy Cloud Foundations', org: 'AWS', date: 'Apr 2025', link: 'https://www.credly.com/badges/663d47c8-f1eb-43c7-a701-59784ebc9a5d/linked_in_profile' },
]

const c = (group: string, title: string, org: string, date: string, link?: string): JourneyItem => ({ kind: 'certification', group, title, org, date, link })

/** Every certification (LinkedIn, Dec 2026), grouped for the "Show all" list. Newest first within each group. */
export const allCertifications: JourneyItem[] = [
  c('AI Engineering & LLMs', 'AI Engineer Essentials: LLMOps & Agentic Systems', 'Zuu Crew AI', 'Sep 2026', 'https://credsverse.com/credentials/3223abc1-eaf7-4e4c-b7c9-befc21cf1127?preview=1'),
  c('AI Engineering & LLMs', 'Claude Code in Action', 'Anthropic', 'Sep 2026', 'https://academy.claude.com/verify/c97853ff484348f9eef43249f2f61c67'),
  c('AI Engineering & LLMs', 'Claude Code 101', 'Anthropic', 'Sep 2026', 'https://academy.claude.com/verify/d2fd8c34786056f98ec808f05f62f0da'),
  c('AI Engineering & LLMs', 'Claude 101', 'Anthropic', 'Apr 2026', 'https://verify.skilljar.com/c/qz8gc838s5mw'),
  c('AI Engineering & LLMs', 'Generative AI with Large Language Models', 'DeepLearning.AI', 'May 2025', `${CR}/verify/NAQ8CLQV251K`),

  c('Deep Learning Specialization courses', 'Sequence Models', 'DeepLearning.AI', 'Aug 2026', `${CR}/records/HJ2C97MO5D8T`),
  c('Deep Learning Specialization courses', 'Structuring Machine Learning Projects', 'DeepLearning.AI', 'Jun 2026', `${CR}/records/Z2BM0TKPYJZO`),
  c('Deep Learning Specialization courses', 'Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization', 'DeepLearning.AI', 'Oct 2025', `${CR}/records/1JEKEKBP39MV`),
  c('Deep Learning Specialization courses', 'Neural Networks and Deep Learning', 'DeepLearning.AI', 'Sep 2025', `${CR}/records/UZC1CSYLUKG4`),

  c('TensorFlow', 'TensorFlow: Advanced Techniques Specialization', 'DeepLearning.AI', 'Nov 2025', `${CR}/specialization/KJBC4SNR67CA`),
  c('TensorFlow', 'Custom Models, Layers, and Loss Functions with TensorFlow', 'DeepLearning.AI', 'Aug 2025', `${CR}/records/LNGUH9KA7BLL`),
  c('TensorFlow', 'Convolutional Neural Networks in TensorFlow', 'DeepLearning.AI', 'Aug 2025', `${CR}/records/L6HOWPX5XVYT`),
  c('TensorFlow', 'Introduction to TensorFlow for AI, Machine Learning, and Deep Learning', 'DeepLearning.AI', 'Aug 2025', `${CR}/records/HJ5XG5GZORNO`),
  c('TensorFlow', 'Generative Deep Learning with TensorFlow', 'DeepLearning.AI', 'Apr 2025', `${CR}/verify/1GIRC22UX74N`),
  c('TensorFlow', 'Advanced Computer Vision with TensorFlow', 'DeepLearning.AI', 'Dec 2024', `${CR}/verify/IFRGC0L35BOG`),

  c('Machine Learning', 'Machine Learning in Production', 'DeepLearning.AI', 'Jan 2025', `${CR}/verify/DU2ZCVJOGR1V`),
  c('Machine Learning', 'Machine Learning Specialization', 'DeepLearning.AI · Stanford', 'Jun 2024', `${CR}/specialization/certificate/2LK4UXHXY24F`),
  c('Machine Learning', 'AWS Educate Machine Learning: DeepRacer', 'AWS', 'Apr 2025', 'https://www.credly.com/badges/f7ca8397-5a00-470b-adc6-2a445f00f242/linked_in_profile'),

  c('MLOps, DevOps & Cloud', '100 Days of MLOps', 'KodeKloud', 'Oct 2026', `${KK}/a24bb5b9-372f-4a30-9b4d-f88adf41b5d9`),
  c('MLOps, DevOps & Cloud', '100 Days of DevOps', 'KodeKloud', 'Oct 2026', `${KK}/4e20ab62-7beb-469d-a11a-1e91c9017182`),
  c('MLOps, DevOps & Cloud', 'Docker Training Course for the Absolute Beginner', 'KodeKloud', 'May 2026', 'https://learn.kodekloud.com/certificate/169514de-7960-4840-9520-d4187fca4739'),
  c('MLOps, DevOps & Cloud', 'Crash Course: Docker for Absolute Beginners', 'KodeKloud', 'Apr 2026', 'https://learn.kodekloud.com/certificate/2a890f12-8416-4647-af15-dbbdf146a419'),
  c('MLOps, DevOps & Cloud', 'AWS Academy Cloud Foundations', 'AWS', 'Apr 2025', 'https://www.credly.com/badges/663d47c8-f1eb-43c7-a701-59784ebc9a5d/linked_in_profile'),
  c('MLOps, DevOps & Cloud', 'Qdrant Essentials', 'Qdrant', 'Mar 2026', 'https://train.qdrant.dev/certificate/QDRANT-66C27763'),

  c('Data & Analytics', 'Microsoft Power BI Data Analyst', 'Microsoft · Coursera', 'Feb 2025', `${CR}/specialization/OPQ81Z695K7Y`),
  c('Data & Analytics', 'Databases and SQL for Data Science with Python', 'IBM · Coursera', 'Jan 2025', `${CR}/verify/K2G3OWQ5342A`),
  c('Data & Analytics', 'Data Science with Python', 'University of Colombo', 'Aug 2024'),
]
