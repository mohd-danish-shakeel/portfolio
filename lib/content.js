// This library loads content from the /content/text directory
// In a real production app, you might use a headless CMS or database

const projects = [
  {
    id: 1,
    slug: 'law-firm-ai-chatbot',
    title: 'Law Firm AI Chatbot',
    description: 'Enterprise client intake, scheduling & case management assistant. Automates legal intake, appointments, and conflict checks.',
    featured_image: '/photos/project-1.jpg',
    demo_video: '/videos/project-1-demo.mp4',
    client: 'Enterprise Law Firm',
    duration: '6 months',
    result: '80% reduction in manual intake work',
    content: `An AI-powered chatbot designed to automate client intake, appointment scheduling, and conflict checks for law firms.
    
Integrated with an internal lawyer dashboard to centralize case flow and operational control. This enterprise-grade AI system handles new and existing client interactions through a conversational interface while automating intake, qualification, scheduling, and case creation with full auditability and compliance.

The system combines a client-facing chatbot with an internal lawyer dashboard ensuring seamless coordination between client communication and legal operations.`,
    challenge: 'Law firms were spending excessive time on repetitive administrative tasks and manual client intake. Manual scheduling caused delays and conflict checking was error-prone, requiring significant paralegal overhead.',
    solution: 'Built an enterprise-grade AI chatbot using Azure Bot Framework that automates new client onboarding, performs conflict-of-interest checks, manages appointment booking, and integrates with a Django backend for lawyer dashboards. Full audit trail maintained for compliance.',
    outcomes: [
      'Reduced front-desk and paralegal workload by 80%',
      'Automated new client intake and qualification',
      'Prevented conflict-of-interest risks with AI checks',
      'Enabled real-time appointment booking without staff',
      'Centralized lawyer availability and case flow'
    ],
    technologies: ['Microsoft Azure Bot Framework', 'Python', 'LangChain', 'Django', 'React', 'SQL Database', 'JWT Authentication'],
    tags: ['Chatbot', 'Legal Tech', 'Automation'],
  },
  {
    id: 2,
    slug: 'ecommerce-ai-sales-chatbot',
    title: 'E-Commerce AI Sales Chatbot',
    description: 'Agentic conversational commerce platform for guided product discovery and AI-driven sales assistance.',
    featured_image: '/photos/project-2.jpg',
    demo_video: '/videos/project-2-demo.mp4',
    client: 'Leading Consumer Brand (Shoes, Bags, Charms)',
    duration: '5 months',
    result: '35% increase in conversion rate',
    content: `An AI-powered sales and support assistant designed to replicate an in-store shopping experience online for a leading consumer brand.

Built to drive conversions, automate support, and deliver guided product discovery. The system combines agentic AI workflows, advanced RAG pipelines, real-time inventory synchronization, and secure transactional APIs to deliver a high-conversion conversational commerce experience.

Customers can explore, compare, and purchase through natural conversation while managing post-order support, creating a seamless end-to-end shopping journey.`,
    challenge: 'Static product browsing resulted in poor conversion rates. Customers struggled with product discovery. Customer support was overwhelming with repetitive queries about orders and inventory.',
    solution: 'Developed a multi-agent AI system using LangGraph orchestration with specialized agents for sales, support, and search. Implemented hybrid RAG pipeline with Qdrant vector database for accurate product matching. Real-time inventory sync with transactional APIs.',
    outcomes: [
      '35% increase in conversion rate',
      'Real-time order tracking and automated support',
      'Personalized product recommendations via RAG',
      '90% reduction in support queries with automation',
      'Seamless add-to-cart within conversational interface'
    ],
    technologies: ['LangChain', 'LangGraph', 'OpenAI GPT-4o', 'FastAPI', 'React', 'Qdrant Vector Database', 'AWS EC2', 'AWS Lambda'],
    tags: ['E-Commerce', 'Chatbot', 'Conversational AI'],
  },
  {
    id: 3,
    slug: 'healthcare-data-parser',
    title: 'Healthcare Data Parser',
    description: 'AI-driven document processing system converting complex medical PDFs into structured patient records.',
    featured_image: '/photos/project-3.jpg',
    demo_video: '/videos/project-3-demo.mp4',
    client: 'Healthcare Organization',
    duration: '4 months',
    result: '90% automation of data entry',
    content: `An AI-driven healthcare document processing system designed to convert complex, scanned, and non-readable medical PDFs into structured, database-ready patient records.

The platform eliminates manual data entry by combining OCR, AI-based medical understanding, and automated data mapping at scale. Transforms raw medical documents into normalized patient data with full HIPAA compliance and secure API integrations.

Supports multiple document formats including operative reports, patient histories, and clinical notes.`,
    challenge: 'Healthcare organizations rely on unstructured medical PDFs that are difficult to search, extract, and digitize. Manual data entry is slow, costly, error-prone, and limits downstream analytics.',
    solution: 'Built a serverless processing pipeline using AWS Textract for OCR combined with LangChain for medical AI understanding. Automatically maps clinical content into standardized JSON schemas that integrate directly with EHRs.',
    outcomes: [
      'Eliminated 90% of manual patient data entry',
      'Accelerated digitization of medical records',
      'Reduced operational errors and compliance risk',
      'Scaled seamlessly across large document volumes',
      'Structured output ready for EHR integration'
    ],
    technologies: ['AWS Textract', 'LangChain', 'FastAPI', 'Next.js', 'Python', 'AWS Lambda', 'SQL Database'],
    tags: ['Healthcare', 'Document Processing', 'OCR'],
  },
  {
    id: 4,
    slug: 'recipe-generator-ai',
    title: 'Recipe Generator - Smart Cooking Assistant',
    description: 'AI-powered application generating personalized recipes based on available ingredients and dietary preferences.',
    featured_image: '/photos/project-4.jpg',
    demo_video: '/videos/project-4-demo.mp4',
    client: 'Consumer App',
    duration: '3 months',
    result: '10K+ active users',
    content: `An AI-powered application that helps users discover healthy and personalized recipes based on the ingredients available in their refrigerator.

The system intelligently considers dietary preferences, allergies, and health benefits to generate complete recipes along with AI-generated food images. Users select ingredients, specify dietary preferences, and receive complete ready-to-cook recipes with step-by-step instructions and health benefits.

Supports multiple diet types: Vegan, Vegetarian, Keto, and allergy-aware filtering.`,
    challenge: 'Users struggle to decide what to cook with limited ingredients. Dietary restrictions and allergies complicate meal planning. Lack of healthy inspiration makes cooking decisions difficult.',
    solution: 'Built serverless application with React frontend and FastAPI backend. Integrated OpenAI GPT-4o-mini for recipe reasoning and Amazon Bedrock for AI-generated food images. LangChain for prompt orchestration.',
    outcomes: [
      'Encourages healthier eating habits',
      'Reduces food waste by utilizing available ingredients',
      'Personalized recommendations based on preferences',
      '10K+ active users on launch',
      'Scalable serverless architecture'
    ],
    technologies: ['React', 'FastAPI', 'OpenAI GPT-4o-mini', 'LangChain', 'Amazon Bedrock', 'AWS Lambda', 'AWS API Gateway', 'SQL Database'],
    tags: ['AI', 'Consumer App', 'Personalization'],
  },
];

const services = [
  {
    id: 1,
    title: 'AI Chatbot Development',
    description: 'End-to-end conversational AI systems from architecture to deployment. Expert in agentic workflows, RAG pipelines, and production-grade chatbots.',
    highlights: [
      'Multi-agent orchestration with LangGraph',
      'Advanced RAG pipelines with vector databases',
      'Integration with existing business systems',
      'Real-time inventory & order synchronization',
      'Enterprise-grade security & compliance',
    ],
  },
  {
    id: 2,
    title: 'AI Document Processing',
    description: 'Intelligent document parsing and data extraction using OCR and AI. Convert unstructured documents into actionable insights.',
    highlights: [
      'OCR with semantic AI understanding',
      'Automated data mapping & normalization',
      'Multi-format document support',
      'Scalable serverless processing',
      'EHR & system integration APIs',
    ],
  },
  {
    id: 3,
    title: 'LLM Integration & Automation',
    description: 'Integrate large language models into your applications. Build smart workflows that automate complex business processes.',
    highlights: [
      'LangChain & LLM orchestration',
      'Prompt engineering & optimization',
      'Structured output generation',
      'Cost-efficient AI implementation',
      'Compliance & data privacy',
    ],
  },
  {
    id: 4,
    title: 'Vector Database & RAG',
    description: 'Build intelligent retrieval systems with semantic search. Advanced RAG pipelines for accurate, context-aware responses.',
    highlights: [
      'Qdrant & vector database setup',
      'Semantic similarity search',
      'Hybrid retrieval strategies',
      'Knowledge base integration',
      'Performance optimization',
    ],
  },
  {
    id: 5,
    title: 'Serverless AI Architecture',
    description: 'Deploy scalable, cost-efficient AI systems on AWS Lambda. Build event-driven architectures for high-volume processing.',
    highlights: [
      'AWS Lambda serverless design',
      'Event-driven processing pipelines',
      'API Gateway & authentication',
      'Real-time monitoring & logging',
      'Cost optimization strategies',
    ],
  },
  {
    id: 6,
    title: 'AI Product Strategy',
    description: 'Strategic consulting on AI implementation. Help you identify opportunities, plan roadmaps, and build competitive AI products.',
    highlights: [
      'AI opportunity assessment',
      'Product roadmap development',
      'Business case modeling',
      'Technology stack recommendations',
      'Go-to-market strategy',
    ],
  },
];

const aboutContent = {
  headline: 'I help leaders turn AI into ROI. I build production-grade AI systems, from conversational commerce to document intelligence.',
  background_sections: [
    'I specialize in building enterprise-grade AI systems that deliver measurable business impact. My expertise spans chatbot development, document processing, LLM integration, and serverless architecture.',
    'I have delivered AI solutions for leading brands in legal tech, e-commerce, healthcare, and consumer applications. Each project focused on solving real business problems with scalable, secure implementations.',
    'My approach balances cutting-edge AI capabilities with practical implementation. I focus on systems that are not just technically sound but also operationally reliable and cost-efficient at scale.',
  ],
  expertise: [
    {
      category: 'AI & LLM',
      skills: [
        'LangChain & LLM Orchestration',
        'OpenAI & Claude Integration',
        'Prompt Engineering',
        'Agentic AI Workflows',
        'Retrieval Augmented Generation (RAG)',
        'Vector Databases & Semantic Search',
      ],
    },
    {
      category: 'Chatbots & Conversational AI',
      skills: [
        'Multi-Agent Systems (LangGraph)',
        'Conversational Commerce',
        'Intent Recognition',
        'Dialogue Management',
        'Context & Memory Management',
        'Human Handoff Integration',
      ],
    },
    {
      category: 'Document Processing',
      skills: [
        'AWS Textract & OCR',
        'PDF Parsing & Extraction',
        'Structured Data Mapping',
        'Medical Document Intelligence',
        'Format Normalization',
        'Compliance & Auditability',
      ],
    },
    {
      category: 'Backend & APIs',
      skills: [
        'FastAPI & Python',
        'RESTful API Design',
        'JWT Authentication',
        'SQL Database Design',
        'Asynchronous Processing',
        'Real-time Data Synchronization',
      ],
    },
    {
      category: 'Cloud & Deployment',
      skills: [
        'AWS Lambda & Serverless',
        'AWS Textract & Bedrock',
        'Qdrant Vector Database',
        'Event-Driven Architecture',
        'Monitoring & Logging',
        'Cost Optimization',
      ],
    },
    {
      category: 'Frontend',
      skills: [
        'React Application Development',
        'Next.js & Modern Web Stack',
        'Responsive UI/UX',
        'Real-time Features',
        'Integration with APIs',
        'Performance Optimization',
      ],
    },
  ],
  philosophy: [
    'AI should solve real business problems. I focus on delivering measurable ROI rather than implementing AI for its own sake.',
    'Production-grade systems require more than just good AI. Security, scalability, and compliance are equally important.',
    'Agentic AI with deterministic control beats ad-hoc LLM responses. Structured workflows ensure reliability and auditability.',
    'Serverless architecture makes AI affordable at scale. Pay only for what you use, while maintaining enterprise reliability.',
    'Continuous learning is essential. The AI landscape evolves rapidly, and staying effective requires constant adaptation.',
  ],
};

export function getAllProjects() {
  return projects;
}

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getAllServices() {
  return services;
}

export function getAboutContent() {
  return aboutContent;
}