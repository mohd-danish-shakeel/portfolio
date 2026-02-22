# 🚀 COMPLETE VS CODE SETUP GUIDE - Step by Step

## What You're About to Do
We're going to create a brand new Next.js project from scratch in VS Code and add all the files to the correct folders.

---

## PART 1: INITIAL SETUP (10 minutes)

### Step 1: Open VS Code

1. Launch **VS Code**
2. Go to **File** → **Open Folder**
3. Choose a location where you want to create your project
4. Example: `C:\Users\YourName\Documents` or `/Users/YourName/Projects`

### Step 2: Create Project Folder

1. In VS Code, open the **Integrated Terminal**
   - Press `Ctrl + `` (backtick) on Windows/Linux
   - Press `Cmd + `` on Mac
   
2. You should see a terminal at the bottom of VS Code

3. Create a new folder for your project:
```bash
mkdir portfolio-site
cd portfolio-site
```

You should see in terminal:
```
C:\Users\YourName\Documents> mkdir portfolio-site
C:\Users\YourName\Documents> cd portfolio-site
C:\Users\YourName\Documents\portfolio-site>
```

### Step 3: Create Next.js Project

Run this command in the terminal:

```bash
npx create-next-app@latest . --javascript --tailwind --no-typescript --no-git
```

**What this command does:**
- `npx create-next-app@latest` - Creates a Next.js project
- `.` - Creates it in the current folder (portfolio-site)
- `--javascript` - Uses JavaScript (not TypeScript)
- `--tailwind` - Installs Tailwind CSS
- `--no-typescript` - Skips TypeScript
- `--no-git` - Skips git initialization

### Step 4: When Prompted, Answer These Questions

The terminal will ask you questions. Answer like this:

```
Would you like to use TypeScript? › No
Would you like to use ESLint? › Yes
Would you like to use Tailwind CSS? › Yes
Would you like to use `src/` directory? › No
Would you like to use App Router? › Yes
Would you like to customize the default import alias? › No
```

**Wait for installation to complete** (2-3 minutes). You'll see:
```
✔ Success! Created portfolio-site
```

---

## PART 2: FOLDER STRUCTURE (What You Just Got)

After creation, your project should look like this:

```
portfolio-site/
├── app/
│   ├── layout.js
│   ├── page.js
│   ├── globals.css
│   └── favicon.ico
├── public/
│   ├── next.svg
│   └── vercel.svg
├── .gitignore
├── next.config.js
├── package.json
├── package-lock.json
├── postcss.config.js
├── tailwind.config.js
└── README.md
```

---

## PART 3: REPLACING FILES (15 minutes)

Now we'll replace the default files with our portfolio files.

### Step 3A: Replace next.config.js

1. In VS Code, open `next.config.js` (left sidebar)
2. **Select ALL** text (`Ctrl + A`)
3. **Delete** it
4. **Paste** this code:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
```

5. **Save** (`Ctrl + S`)

### Step 3B: Replace package.json

1. Open `package.json`
2. **Select ALL** (`Ctrl + A`)
3. **Delete** it
4. **Paste** this code:

```json
{
  "name": "portfolio-site",
  "version": "1.0.0",
  "description": "Professional AI Solutions & Consulting Portfolio",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "gray-matter": "^4.0.3"
  },
  "devDependencies": {
    "tailwindcss": "^3.3.0",
    "postcss": "^8.4.31",
    "autoprefixer": "^10.4.16"
  }
}
```

5. **Save** (`Ctrl + S`)

### Step 3C: Replace tailwind.config.js

1. Open `tailwind.config.js`
2. **Select ALL** (`Ctrl + A`)
3. **Delete** it
4. **Paste** this code:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        black: '#000000',
        white: '#ffffff',
        gray: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
        },
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
```

5. **Save** (`Ctrl + S`)

### Step 3D: Replace postcss.config.js

1. Open `postcss.config.js`
2. **Select ALL** (`Ctrl + A`)
3. **Delete** it
4. **Paste** this code:

```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

5. **Save** (`Ctrl + S`)

### Step 3E: Replace app/globals.css

1. Open `app/globals.css`
2. **Select ALL** (`Ctrl + A`)
3. **Delete** it
4. **Paste** this code:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  background-color: #ffffff;
  color: #000000;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  line-height: 1.6;
}

a {
  text-decoration: none;
  color: inherit;
  transition: color 0.3s ease;
}

h1, h2, h3, h4, h5, h6 {
  font-weight: 600;
  line-height: 1.2;
}

h1 {
  font-size: 2.5rem;
}

h2 {
  font-size: 2rem;
}

h3 {
  font-size: 1.5rem;
}

@media (max-width: 768px) {
  h1 {
    font-size: 1.875rem;
  }
  h2 {
    font-size: 1.5rem;
  }
  h3 {
    font-size: 1.25rem;
  }
}
```

5. **Save** (`Ctrl + S`)

### Step 3F: Replace app/layout.js

1. Open `app/layout.js`
2. **Select ALL** (`Ctrl + A`)
3. **Delete** it
4. **Paste** this code:

```javascript
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'AI Solutions & Consulting Portfolio',
  description: 'Expert AI architecture, consulting, and strategic guidance for businesses.',
  openGraph: {
    title: 'AI Solutions & Consulting Portfolio',
    description: 'Expert AI architecture, consulting, and strategic guidance for businesses.',
    url: 'https://yourportfolio.com',
    siteName: 'AI Solutions Portfolio',
    images: [
      {
        url: 'https://yourportfolio.com/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-white text-black">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
```

5. **Save** (`Ctrl + S`)

### Step 3G: Replace app/page.js

1. Open `app/page.js`
2. **Select ALL** (`Ctrl + A`)
3. **Delete** it
4. **Paste** THIS CODE (it's long - copy carefully):

```javascript
import Image from 'next/image';
import Link from 'next/link';
import { getAllProjects, getAllServices } from '@/lib/content';

export const metadata = {
  title: 'Home - AI Solutions & Consulting Portfolio',
  description: 'Welcome to my AI solutions and consulting portfolio. Specializing in AI architecture, strategy, and implementation.',
};

export default function Home() {
  const projects = getAllProjects().slice(0, 3);
  const services = getAllServices();

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-start px-6 md:px-12 lg:px-16 py-20 bg-white">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            AI Solutions<br />& Consulting
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl">
            I help businesses architect, implement, and scale AI solutions. From strategic planning to hands-on development, I guide organizations through their AI transformation journey.
          </p>
          <div className="flex gap-4 flex-wrap">
            <Link href="/projects" className="px-8 py-3 bg-black text-white rounded hover:bg-gray-800 transition">
              View My Work
            </Link>
            <Link href="/contact" className="px-8 py-3 border border-black text-black rounded hover:bg-black hover:text-white transition">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">What I Do</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="p-6 bg-white border border-gray-200 rounded hover:shadow-lg transition">
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-700 text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {projects.map((project) => (
              <Link key={project.id} href={`/projects/${project.slug}`}>
                <div className="bg-white border border-gray-200 rounded overflow-hidden hover:shadow-lg transition cursor-pointer">
                  <div className="relative h-48 bg-gray-200 flex items-center justify-center">
                    {project.featured_image ? (
                      <img
                        src={project.featured_image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-gray-400">Project Image</span>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                    <p className="text-gray-700 text-sm mb-4">{project.description}</p>
                    <div className="flex gap-2 flex-wrap">
                      {project.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link href="/projects" className="px-8 py-3 border border-black text-black rounded hover:bg-black hover:text-white transition inline-block">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-black text-white border-t border-gray-800">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your AI Strategy?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Let's discuss how AI can drive growth and innovation in your organization.
          </p>
          <Link href="/contact" className="px-8 py-3 bg-white text-black rounded hover:bg-gray-100 transition inline-block">
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
```

5. **Save** (`Ctrl + S`)

---

## PART 4: CREATE NEW FOLDERS AND FILES (20 minutes)

Now we need to create folders and files that don't exist yet.

### Step 4A: Create Components Folder

1. **Right-click** on the project folder (portfolio-site) in the left sidebar
2. Click **New Folder**
3. Name it: `components`
4. Press **Enter**

You should now see a `components` folder in the sidebar.

### Step 4B: Create Header Component

1. **Right-click** on the `components` folder
2. Click **New File**
3. Name it: `Header.js`
4. **Paste** this code:

```javascript
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="font-bold text-lg hover:text-gray-700 transition">
          AI Solutions
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 items-center">
          <Link href="/" className="hover:text-gray-700 transition">
            Home
          </Link>
          <Link href="/about" className="hover:text-gray-700 transition">
            About
          </Link>
          <Link href="/services" className="hover:text-gray-700 transition">
            Services
          </Link>
          <Link href="/projects" className="hover:text-gray-700 transition">
            Projects
          </Link>
          <Link href="/contact" className="px-6 py-2 bg-black text-white rounded hover:bg-gray-800 transition">
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-6 py-4 space-y-4">
            <Link href="/" className="block hover:text-gray-700 transition" onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link href="/about" className="block hover:text-gray-700 transition" onClick={() => setIsOpen(false)}>
              About
            </Link>
            <Link href="/services" className="block hover:text-gray-700 transition" onClick={() => setIsOpen(false)}>
              Services
            </Link>
            <Link href="/projects" className="block hover:text-gray-700 transition" onClick={() => setIsOpen(false)}>
              Projects
            </Link>
            <Link href="/contact" className="block px-6 py-2 bg-black text-white rounded text-center hover:bg-gray-800 transition" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
```

5. **Save** (`Ctrl + S`)

### Step 4C: Create Footer Component

1. **Right-click** on the `components` folder
2. Click **New File**
3. Name it: `Footer.js`
4. **Paste** this code:

```javascript
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-bold text-lg mb-4">AI Solutions</h3>
            <p className="text-gray-400 text-sm">
              Expert AI consulting and implementation for forward-thinking organizations.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-bold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-white transition">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-400 hover:text-white transition">
                  Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/services" className="text-gray-400 hover:text-white transition">
                  AI Strategy
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-400 hover:text-white transition">
                  Implementation
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-400 hover:text-white transition">
                  Consulting
                </a>
              </li>
              <li>
                <a href="/services" className="text-gray-400 hover:text-white transition">
                  Mentoring
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:mohd.danish.shakil@gmail.com" className="text-gray-400 hover:text-white transition">
                  Email
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition">
                  Twitter
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} AI Solutions. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/" className="text-gray-400 hover:text-white text-sm transition">
              Privacy Policy
            </Link>
            <Link href="/" className="text-gray-400 hover:text-white text-sm transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

5. **Save** (`Ctrl + S`)

### Step 4D: Create lib Folder

1. **Right-click** on the project folder (portfolio-site)
2. Click **New Folder**
3. Name it: `lib`

### Step 4E: Create content.js

1. **Right-click** on the `lib` folder
2. Click **New File**
3. Name it: `content.js`
4. **Paste** this code (it's very long - copy carefully):

```javascript
// This library loads content from the /content/text directory
// In a real production app, you might use a headless CMS or database

const projects = [
  {
    id: 1,
    slug: 'ai-integration-platform',
    title: 'AI Integration Platform',
    description: 'Built a comprehensive platform enabling enterprises to integrate AI capabilities into existing workflows.',
    featured_image: '/photos/project-1.jpg',
    demo_video: '/videos/project-1-demo.mp4',
    client: 'Fortune 500 Technology Company',
    duration: '6 months',
    result: '40% efficiency increase',
    content: `This project involved architecting and implementing a comprehensive AI integration platform that enabled a Fortune 500 technology company to embed AI capabilities across their entire product ecosystem.

The platform was designed to be modular and scalable, allowing different teams to leverage AI features without requiring deep machine learning expertise. We implemented a microservices architecture with robust APIs for model serving, data processing, and result aggregation.

The implementation included real-time monitoring, automated retraining pipelines, and comprehensive logging to ensure the AI models performed reliably in production. We also built an intuitive dashboard for non-technical stakeholders to monitor performance and make configuration adjustments.`,
    challenge: 'The organization had siloed AI efforts across multiple teams with inconsistent approaches to model training, deployment, and monitoring. This led to technical debt, duplicated efforts, and difficulty in scaling AI initiatives.',
    solution: 'We designed a centralized platform that standardized AI workflows while maintaining flexibility for different use cases. The platform included tools for data preparation, model training, validation, deployment, and monitoring—all accessible through intuitive interfaces.',
    outcomes: [
      '40% improvement in operational efficiency through AI automation',
      'Reduced time-to-value for new AI projects from 6 months to 2-3 weeks',
      'Enabled 50+ non-ML engineers to leverage AI in their work',
      'Decreased model maintenance costs by 35% through automated retraining'
    ],
    technologies: ['Python', 'TensorFlow', 'FastAPI', 'Docker', 'Kubernetes', 'PostgreSQL', 'React'],
    tags: ['AI Architecture', 'Platform Engineering', 'ML Ops'],
  },
  {
    id: 2,
    slug: 'predictive-analytics-system',
    title: 'Predictive Analytics System',
    description: 'Developed a real-time predictive analytics platform for financial forecasting and risk assessment.',
    featured_image: '/photos/project-2.jpg',
    client: 'Leading Financial Services Firm',
    duration: '4 months',
    result: '25% improvement in forecast accuracy',
    content: `This engagement focused on building a state-of-the-art predictive analytics system for a leading financial services firm. The system needed to process massive volumes of market data and generate accurate forecasts in real-time.

We implemented an ensemble of advanced machine learning models including LSTM neural networks for time series forecasting, gradient boosting models for feature importance analysis, and probabilistic models for uncertainty quantification.

The system was designed to handle streaming data ingestion, real-time model inference, and continuous model evaluation against ground truth data. We also built comprehensive backtesting frameworks to validate model performance across historical periods and different market conditions.`,
    challenge: 'Existing forecasting systems were slow, inaccurate, and difficult to maintain. The models were outdated and couldn\'t adapt to changing market conditions. Risk assessments were manual and error-prone.',
    solution: 'We built a modern, automated system with continuous learning capabilities. The system automatically retrains models as new data arrives and can quickly adapt to market regime changes. We implemented multiple validation layers and circuit breakers to prevent bad predictions from affecting trading decisions.',
    outcomes: [
      '25% improvement in forecast accuracy compared to legacy system',
      'Reduced forecast generation time from 2 hours to 5 minutes',
      'Implemented automated model validation reducing manual review by 80%',
      'Enabled real-time risk assessment for portfolio optimization'
    ],
    technologies: ['Python', 'TensorFlow', 'Scikit-learn', 'Apache Kafka', 'Spark', 'PostgreSQL', 'Grafana'],
    tags: ['Predictive Analytics', 'Finance', 'Real-time Systems'],
  },
  {
    id: 3,
    slug: 'recommendation-engine',
    title: 'Intelligent Recommendation Engine',
    description: 'Created a personalized recommendation system that increased user engagement and conversion rates.',
    featured_image: '/photos/project-3.jpg',
    client: 'E-Commerce Platform',
    duration: '5 months',
    result: '35% increase in conversion rate',
    content: `We designed and implemented a sophisticated recommendation engine for a major e-commerce platform that personalized user experiences and significantly increased sales.

The system combined collaborative filtering, content-based recommendations, and contextual bandits to deliver optimal recommendations for each user. We implemented A/B testing frameworks to continuously optimize the recommendation strategy based on user behavior.

The architecture was built to handle millions of daily active users with sub-100ms response times. We used collaborative filtering for user-user and item-item similarities, deep learning models for content understanding, and reinforcement learning algorithms to optimize for long-term user value.`,
    challenge: 'The platform was using a simple rule-based recommendation system that didn\'t adapt to user preferences or market trends. This resulted in generic recommendations that users often ignored.',
    solution: 'We implemented a multi-model ensemble approach that learned user preferences from behavior, combined product similarity metrics, and continuously optimized for key business metrics. The system could also handle cold-start problems for new users and products.',
    outcomes: [
      '35% increase in conversion rate',
      '28% improvement in average order value',
      'Reduced customer acquisition cost by 22%',
      'Improved user engagement metrics by 45%'
    ],
    technologies: ['Python', 'PyTorch', 'Surprise Library', 'Redis', 'Apache Spark', 'Node.js', 'Vue.js'],
    tags: ['Recommendation Systems', 'E-Commerce', 'Machine Learning'],
  },
  {
    id: 4,
    slug: 'nlp-document-processing',
    title: 'NLP Document Processing System',
    description: 'Automated document analysis and classification system handling thousands of documents daily.',
    featured_image: '/photos/project-4.jpg',
    client: 'Legal & Compliance Firm',
    duration: '3 months',
    result: '90% automation rate',
    content: `This project involved building a comprehensive NLP system for automating document processing tasks for a legal and compliance firm.

We implemented state-of-the-art transformer-based models for document classification, entity extraction, relationship extraction, and summarization. The system could automatically classify documents by type, extract key entities and dates, identify relevant clauses, and generate summaries for human review.

The solution included a feedback loop mechanism where human corrections could be used to continuously improve model performance. We also implemented explainability features so users could understand why the system made specific classification decisions.`,
    challenge: 'The firm was spending thousands of hours manually reviewing and categorizing documents. This process was slow, expensive, and prone to human error.',
    solution: 'We deployed a NLP system using transformer models (BERT, RoBERTa) fine-tuned on their document corpus. The system could classify, extract key information, and flag documents requiring attention with high accuracy.',
    outcomes: [
      '90% of documents automatically processed without human intervention',
      'Reduced document processing time from weeks to hours',
      'Improved consistency in document classification and entity extraction',
      '85% cost reduction in document review activities'
    ],
    technologies: ['Python', 'Hugging Face Transformers', 'spaCy', 'Flask', 'PostgreSQL', 'Elasticsearch', 'React'],
    tags: ['NLP', 'Automation', 'Legal Tech'],
  },
  {
    id: 5,
    slug: 'computer-vision-quality-control',
    title: 'Computer Vision Quality Control',
    description: 'Implemented visual inspection system for manufacturing quality assurance.',
    featured_image: '/photos/project-5.jpg',
    client: 'Manufacturing Corporation',
    duration: '4 months',
    result: '99.2% defect detection accuracy',
    content: `We developed a computer vision system for automated quality control on a manufacturing production line, replacing manual visual inspection with an AI-powered system.

The system used convolutional neural networks to detect various types of defects in manufactured products. We implemented techniques like attention mechanisms and feature pyramid networks to catch even subtle defects that human inspectors might miss.

The solution was integrated into the production line with real-time alerts, allowing for immediate action when defects are detected. We also built statistical monitoring to track defect rates and patterns over time.`,
    challenge: 'Manual quality control was slow, inconsistent, and expensive. Defects sometimes reached customers, damaging reputation and increasing warranty costs.',
    solution: 'We trained custom CNN models on thousands of labeled images of products, both defective and normal. The system could identify multiple defect types with high confidence and integrate seamlessly with the production line.',
    outcomes: [
      '99.2% defect detection accuracy',
      'Reduced production line throughput reduction from manual inspection by 40%',
      'Decreased customer-reported defects by 87%',
      'Improved worker safety by reducing exposure to repetitive tasks'
    ],
    technologies: ['Python', 'PyTorch', 'OpenCV', 'FastAPI', 'RaspberryPi', 'SQLite', 'Grafana'],
    tags: ['Computer Vision', 'Manufacturing', 'IoT'],
  },
  {
    id: 6,
    slug: 'chatbot-conversational-ai',
    title: 'Enterprise Chatbot Platform',
    description: 'Built a conversational AI platform handling customer support at scale.',
    featured_image: '/photos/project-6.jpg',
    client: 'Large SaaS Company',
    duration: '6 months',
    result: '70% support ticket deflection',
    content: `This project involved architecting and deploying an enterprise-grade conversational AI platform for customer support.

We built a multi-turn dialogue system using transformer-based language models, intent classification, and entity extraction. The system could understand customer queries, retrieve relevant information, and provide helpful responses in a natural and conversational manner.

The platform included escalation logic to seamlessly hand off complex issues to human agents, conversation memory for context awareness, and continuous learning from customer interactions. We also implemented safety measures to prevent the chatbot from providing incorrect or harmful information.`,
    challenge: 'The company was overwhelmed with customer support tickets. Response times were slow, and customers were frustrated. Support costs were skyrocketing.',
    solution: 'We deployed a GPT-based chatbot with RAG (Retrieval Augmented Generation) to provide accurate information from their knowledge base. The system could handle common questions and escalate complex issues to humans.',
    outcomes: [
      '70% of support tickets automatically resolved without human intervention',
      'Reduced average response time from 4 hours to 2 minutes',
      'Improved customer satisfaction scores by 35%',
      'Decreased support costs by $500K annually'
    ],
    technologies: ['Python', 'OpenAI API', 'Langchain', 'FastAPI', 'PostgreSQL', 'Redis', 'React'],
    tags: ['NLP', 'Chatbots', 'Customer Support'],
  },
];

const services = [
  {
    id: 1,
    title: 'AI Strategy & Consulting',
    description: 'Help organizations develop comprehensive AI strategies aligned with business objectives. From assessment to roadmap creation.',
    highlights: [
      'AI capability assessment and gap analysis',
      'Strategic roadmap development',
      'Technology stack recommendations',
      'ROI modeling and business case development',
      'Organizational readiness assessment',
    ],
  },
  {
    id: 2,
    title: 'AI Architecture & Design',
    description: 'Design scalable, maintainable AI systems that integrate seamlessly with existing infrastructure.',
    highlights: [
      'End-to-end system architecture design',
      'Data pipeline and infrastructure design',
      'Model serving and deployment strategies',
      'Security and compliance integration',
      'Performance optimization planning',
    ],
  },
  {
    id: 3,
    title: 'Implementation & Development',
    description: 'Hands-on implementation of AI solutions from prototype to production deployment.',
    highlights: [
      'Model development and training',
      'Production system implementation',
      'Integration with existing systems',
      'Testing and validation frameworks',
      'Deployment and monitoring setup',
    ],
  },
  {
    id: 4,
    title: 'CTO & Technical Advisory',
    description: 'Serve as technical advisor to leadership on AI initiatives, technology decisions, and team structure.',
    highlights: [
      'Technical strategy guidance',
      'Technology vendor evaluation',
      'Build vs. buy decisions',
      'Team structure and hiring guidance',
      'Technical risk assessment',
    ],
  },
  {
    id: 5,
    title: 'Team Mentoring & Training',
    description: 'Build AI capabilities within your organization through mentoring and training programs.',
    highlights: [
      'Technical mentoring for engineers',
      'Team capability assessment',
      'Custom training programs',
      'Best practices documentation',
      'Knowledge transfer sessions',
    ],
  },
  {
    id: 6,
    title: 'MLOps & System Optimization',
    description: 'Establish robust ML operations and optimize model performance in production.',
    highlights: [
      'ML pipeline automation',
      'Model monitoring and observability',
      'Continuous retraining strategies',
      'Performance optimization',
      'Cost efficiency improvements',
    ],
  },
];

const aboutContent = {
  headline: 'I help organizations build, scale, and optimize AI solutions. With deep expertise in machine learning architecture, strategy, and implementation, I guide companies through their AI transformation journey.',
  background_sections: [
    'I have spent over a decade working at the intersection of artificial intelligence, software engineering, and business strategy. I\'ve led teams building AI platforms from scratch, scaled systems to serve millions of users, and guided organizations through strategic AI initiatives.',
    'My experience spans various industries including technology, finance, healthcare, and manufacturing. I\'ve worked with startups in their early stages of AI adoption as well as Fortune 500 companies optimizing complex AI operations.',
    'I believe the best AI solutions balance technical excellence with practical business value. That\'s why I focus not just on building sophisticated models, but on ensuring they create measurable impact for organizations and their users.',
  ],
  expertise: [
    {
      category: 'Machine Learning',
      skills: [
        'Deep Learning & Neural Networks',
        'Natural Language Processing',
        'Computer Vision',
        'Recommender Systems',
        'Predictive Analytics',
        'Reinforcement Learning',
      ],
    },
    {
      category: 'Data Engineering',
      skills: [
        'Data Pipeline Architecture',
        'Real-time Data Processing',
        'Data Quality & Governance',
        'ETL/ELT Systems',
        'Data Warehousing',
        'Stream Processing',
      ],
    },
    {
      category: 'ML Operations',
      skills: [
        'Model Serving & Deployment',
        'ML Monitoring & Observability',
        'Model Training Automation',
        'A/B Testing & Experimentation',
        'Feature Engineering & Management',
        'MLOps Tools & Platforms',
      ],
    },
    {
      category: 'Architecture & Design',
      skills: [
        'System Architecture Design',
        'Scalability & Performance',
        'Cloud Platforms (AWS, GCP, Azure)',
        'Microservices & APIs',
        'Security & Compliance',
        'Infrastructure as Code',
      ],
    },
    {
      category: 'Strategy & Business',
      skills: [
        'AI Strategy Development',
        'Business Case Development',
        'ROI Analysis & Modeling',
        'Organizational Change Management',
        'Vendor Evaluation',
        'Risk Assessment',
      ],
    },
    {
      category: 'Leadership',
      skills: [
        'Technical Mentoring',
        'Team Building',
        'Stakeholder Management',
        'Decision Making',
        'Problem Solving',
        'Knowledge Transfer',
      ],
    },
  ],
  philosophy: [
    'AI should solve real problems, not create new ones. I focus on use cases where AI provides clear, measurable value rather than implementing AI for its own sake.',
    'Technical excellence is necessary but not sufficient. The best AI solutions balance sophisticated technology with practical implementation, maintainability, and business alignment.',
    'People matter more than tools. While I stay current with the latest technologies, I believe the real value comes from helping teams understand AI concepts and making informed decisions.',
    'Transparency and explainability are crucial. AI systems should be understandable to the people who rely on them, especially in high-stakes domains.',
    'Continuous learning is essential. The AI landscape evolves rapidly, and staying effective requires constant learning and adaptation.',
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
```

5. **Save** (`Ctrl + S`)

---

## PART 5: CREATE REMAINING PAGES (15 minutes)

### Step 5A: Create About Page

1. **Right-click** on `app` folder
2. Click **New Folder**
3. Name it: `about`

4. **Right-click** on `about` folder
5. Click **New File**
6. Name it: `page.js`
7. **Paste** this code:

```javascript
import Link from 'next/link';
import { getAboutContent } from '@/lib/content';

export const metadata = {
  title: 'About - AI Solutions & Consulting Portfolio',
  description: 'Learn about my background, expertise, and approach to AI consulting and architecture.',
};

export default function About() {
  const about = getAboutContent();

  return (
    <div>
      {/* Hero */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Me</h1>
          <p className="text-lg md:text-xl text-gray-700">{about.headline}</p>
        </div>
      </section>

      {/* Background */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-gray-50 border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Background</h2>
          <div className="space-y-6 text-gray-700">
            {about.background_sections.map((section, idx) => (
              <p key={idx}>{section}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Areas of Expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {about.expertise.map((item, idx) => (
              <div key={idx} className="p-6 bg-gray-50 rounded border border-gray-200">
                <h3 className="text-lg font-bold mb-3">{item.category}</h3>
                <ul className="space-y-2 text-gray-700 text-sm">
                  {item.skills.map((skill, i) => (
                    <li key={i}>• {skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-black text-white border-b border-gray-800">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">My Philosophy</h2>
          <div className="space-y-6 text-gray-300">
            {about.philosophy.map((point, idx) => (
              <p key={idx}>{point}</p>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-white border-t border-gray-200">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Let's Connect</h2>
          <p className="text-lg text-gray-700 mb-8">
            Interested in discussing your AI strategy? I'd love to hear about your goals.
          </p>
          <Link href="/contact" className="px-8 py-3 bg-black text-white rounded hover:bg-gray-800 transition inline-block">
            Contact Me
          </Link>
        </div>
      </section>
    </div>
  );
}
```

8. **Save** (`Ctrl + S`)

### Step 5B: Create Services Page

1. **Right-click** on `app` folder
2. Click **New Folder**
3. Name it: `services`

4. **Right-click** on `services` folder
5. Click **New File**
6. Name it: `page.js`
7. **Paste** this code:

```javascript
import Link from 'next/link';
import { getAllServices } from '@/lib/content';

export const metadata = {
  title: 'Services - AI Solutions & Consulting Portfolio',
  description: 'Explore my consulting services: AI strategy, architecture, implementation, and mentoring.',
};

export default function Services() {
  const services = getAllServices();

  return (
    <div>
      {/* Hero */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Services</h1>
          <p className="text-lg md:text-xl text-gray-700">
            I offer comprehensive AI consulting and implementation services tailored to your business needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div key={service.id} className="p-8 bg-white border border-gray-200 rounded hover:shadow-lg transition">
                <div className="text-3xl font-bold text-black mb-4">0{service.id}</div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">{service.description}</p>
                
                {service.highlights && (
                  <div className="mb-6">
                    <h4 className="font-bold text-sm mb-3 uppercase text-gray-900">Key Highlights:</h4>
                    <ul className="space-y-2">
                      {service.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-sm text-gray-700 flex items-start">
                          <span className="mr-2">→</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <Link href="/contact" className="text-black font-semibold hover:underline inline-flex items-center">
                  Learn More
                  <span className="ml-2">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">My Approach</h2>
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="text-3xl font-bold text-gray-300 min-w-fit">01</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Discovery & Assessment</h3>
                <p className="text-gray-700">
                  I begin by understanding your current state, business goals, and challenges. This thorough assessment forms the foundation for all subsequent recommendations.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="text-3xl font-bold text-gray-300 min-w-fit">02</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Strategy & Planning</h3>
                <p className="text-gray-700">
                  Together, we develop a comprehensive AI strategy that aligns with your business objectives, technical constraints, and resource availability.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="text-3xl font-bold text-gray-300 min-w-fit">03</div>
              <div>
                <h3 className="text-xl font-bold mb-2">Implementation & Support</h3>
                <p className="text-gray-700">
                  I guide your team through implementation, provide hands-on support, and ensure successful adoption of AI solutions within your organization.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-black text-white border-t border-gray-800">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Let's discuss which service is the best fit for your needs.
          </p>
          <Link href="/contact" className="px-8 py-3 bg-white text-black rounded hover:bg-gray-100 transition inline-block">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
```

8. **Save** (`Ctrl + S`)

### Step 5C: Create Projects Page

1. **Right-click** on `app` folder
2. Click **New Folder**
3. Name it: `projects`

4. **Right-click** on `projects` folder
5. Click **New File**
6. Name it: `page.js`
7. **Paste** this code:

```javascript
import Link from 'next/link';
import { getAllProjects } from '@/lib/content';

export const metadata = {
  title: 'Projects - AI Solutions & Consulting Portfolio',
  description: 'View my case studies and completed projects in AI architecture, implementation, and consulting.',
};

export default function Projects() {
  const projects = getAllProjects();

  return (
    <div>
      {/* Hero */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Projects & Case Studies</h1>
          <p className="text-lg md:text-xl text-gray-700">
            Explore the work I've done helping organizations implement AI solutions and transform their operations.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link key={project.id} href={`/projects/${project.slug}`}>
                <div className="h-full bg-white border border-gray-200 rounded overflow-hidden hover:shadow-xl transition cursor-pointer flex flex-col">
                  <div className="relative h-48 bg-gray-200 flex items-center justify-center overflow-hidden">
                    {project.featured_image ? (
                      <img
                        src={project.featured_image}
                        alt={project.title}
                        className="w-full h-full object-cover hover:scale-105 transition"
                      />
                    ) : (
                      <span className="text-gray-400 text-sm">Project Image</span>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold mb-2">{project.title}</h3>
                    <p className="text-gray-700 text-sm mb-4 flex-grow">{project.description}</p>
                    <div className="flex gap-2 flex-wrap">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-black text-white border-t border-gray-800">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Interested in a Project?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Whether you need AI implementation, strategy consulting, or architecture design, let's discuss how I can help.
          </p>
          <Link href="/contact" className="px-8 py-3 bg-white text-black rounded hover:bg-gray-100 transition inline-block">
            Start a Project
          </Link>
        </div>
      </section>
    </div>
  );
}
```

8. **Save** (`Ctrl + S`)

### Step 5D: Create Project Detail Page

1. **Right-click** on `projects` folder
2. Click **New Folder**
3. Name it: `[slug]`

4. **Right-click** on `[slug]` folder
5. Click **New File**
6. Name it: `page.js`
7. **Paste** this code:

```javascript
import Link from 'next/link';
import { getAllProjects, getProjectBySlug } from '@/lib/content';

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const project = getProjectBySlug(params.slug);
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }
  return {
    title: `${project.title} - Projects`,
    description: project.description,
  };
}

export default function ProjectDetail({ params }) {
  const project = getProjectBySlug(params.slug);
  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === params.slug);
  const nextProject = allProjects[currentIndex + 1];
  const previousProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;

  if (!project) {
    return (
      <div className="px-6 md:px-12 lg:px-16 py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
        <Link href="/projects" className="text-black hover:underline">
          ← Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="px-6 md:px-12 lg:px-16 py-12 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <Link href="/projects" className="text-gray-600 hover:text-black mb-4 inline-flex items-center">
            ← Back to Projects
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">{project.title}</h1>
          <p className="text-xl text-gray-700 mb-6">{project.description}</p>
          <div className="flex gap-4 flex-wrap mb-8">
            {project.tags.map((tag) => (
              <span key={tag} className="text-sm bg-gray-100 text-gray-700 px-4 py-2 rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {project.featured_image && (
        <section className="px-6 md:px-12 lg:px-16 py-8 bg-gray-50 border-b border-gray-200">
          <div className="max-w-4xl mx-auto">
            <div className="relative h-96 bg-gray-200 rounded overflow-hidden">
              <img
                src={project.featured_image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* Project Details */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {project.client && (
              <div>
                <h3 className="text-sm font-bold uppercase text-gray-600 mb-2">Client</h3>
                <p className="text-lg font-semibold">{project.client}</p>
              </div>
            )}
            {project.duration && (
              <div>
                <h3 className="text-sm font-bold uppercase text-gray-600 mb-2">Duration</h3>
                <p className="text-lg font-semibold">{project.duration}</p>
              </div>
            )}
            {project.result && (
              <div>
                <h3 className="text-sm font-bold uppercase text-gray-600 mb-2">Result</h3>
                <p className="text-lg font-semibold">{project.result}</p>
              </div>
            )}
          </div>

          <div className="prose prose-sm max-w-none">
            <h2 className="text-3xl font-bold mb-6">Overview</h2>
            <div className="text-gray-700 space-y-4 mb-12">
              {project.content.split('\n\n').map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {project.challenge && (
            <div className="mb-12 p-8 bg-gray-50 rounded border border-gray-200">
              <h3 className="text-2xl font-bold mb-4">The Challenge</h3>
              <p className="text-gray-700 text-lg">{project.challenge}</p>
            </div>
          )}

          {project.solution && (
            <div className="mb-12 p-8 bg-gray-50 rounded border border-gray-200">
              <h3 className="text-2xl font-bold mb-4">The Solution</h3>
              <p className="text-gray-700 text-lg">{project.solution}</p>
            </div>
          )}

          {project.outcomes && (
            <div className="mb-12">
              <h3 className="text-2xl font-bold mb-6">Key Outcomes</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.outcomes.map((outcome, idx) => (
                  <div key={idx} className="p-4 border border-gray-200 rounded">
                    <p className="text-gray-700">{outcome}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Video Demo (if available) */}
      {project.demo_video && (
        <section className="px-6 md:px-12 lg:px-16 py-20 bg-gray-50 border-b border-gray-200">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Demo & Walkthrough</h2>
            <div className="relative bg-black rounded overflow-hidden" style={{ paddingBottom: '56.25%', height: 0 }}>
              <video
                controls
                className="absolute top-0 left-0 w-full h-full"
                poster={project.featured_image}
              >
                <source src={project.demo_video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </section>
      )}

      {/* Technologies Used */}
      {project.technologies && (
        <section className="px-6 md:px-12 lg:px-16 py-20 bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Technologies & Tools</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {project.technologies.map((tech, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded text-center border border-gray-200">
                  <p className="font-semibold text-gray-900">{tech}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Navigation to next/previous projects */}
      <section className="px-6 md:px-12 lg:px-16 py-16 bg-white border-t border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {previousProject ? (
              <Link href={`/projects/${previousProject.slug}`}>
                <div className="p-6 border border-gray-200 rounded hover:shadow-lg transition cursor-pointer">
                  <p className="text-sm text-gray-600 mb-2">← Previous Project</p>
                  <p className="font-bold text-lg hover:underline">{previousProject.title}</p>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextProject ? (
              <Link href={`/projects/${nextProject.slug}`}>
                <div className="p-6 border border-gray-200 rounded hover:shadow-lg transition cursor-pointer text-right">
                  <p className="text-sm text-gray-600 mb-2">Next Project →</p>
                  <p className="font-bold text-lg hover:underline">{nextProject.title}</p>
                </div>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-black text-white border-t border-gray-800">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Like What You See?</h2>
          <p className="text-lg text-gray-300 mb-8">
            Let's discuss how similar expertise can benefit your organization.
          </p>
          <Link href="/contact" className="px-8 py-3 bg-white text-black rounded hover:bg-gray-100 transition inline-block">
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
```

8. **Save** (`Ctrl + S`)

### Step 5E: Create Contact Page

1. **Right-click** on `app` folder
2. Click **New Folder**
3. Name it: `contact`

4. **Right-click** on `contact` folder
5. Click **New File**
6. Name it: `page.js`
7. **Paste** this code:

```javascript
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you'd send this to an API endpoint or email service
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div>
      {/* Hero */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Get in Touch</h1>
          <p className="text-lg md:text-xl text-gray-700">
            Have a project in mind or want to discuss your AI strategy? I'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white p-8 md:p-12 border border-gray-200 rounded">
            {submitted && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded">
                <p className="text-green-800 font-semibold">
                  ✓ Thank you for your message! I'll get back to you soon.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black"
                  placeholder="What is this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:border-black resize-none"
                  placeholder="Tell me about your project or question..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-black text-white rounded font-semibold hover:bg-gray-800 transition"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="px-6 md:px-12 lg:px-16 py-20 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12">Other Ways to Connect</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 border border-gray-200 rounded">
              <h3 className="text-lg font-bold mb-3">Email</h3>
              <a href="mailto:mohd.danish.shakil@gmail.com" className="text-black hover:underline font-semibold">
                mohd.danish.shakil@gmail.com
              </a>
            </div>
            <div className="p-8 border border-gray-200 rounded">
              <h3 className="text-lg font-bold mb-3">LinkedIn</h3>
              <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="text-black hover:underline font-semibold">
                /in/yourprofile
              </a>
            </div>
            <div className="p-8 border border-gray-200 rounded">
              <h3 className="text-lg font-bold mb-3">GitHub</h3>
              <a href="https://https://github.com/mohd-danish-shakeel" target="_blank" rel="noopener noreferrer" className="text-black hover:underline font-semibold">
                https://github.com/mohd-danish-shakeel
              </a>
            </div>
            <div className="p-8 border border-gray-200 rounded">
              <h3 className="text-lg font-bold mb-3">Twitter / X</h3>
              <a href="https://twitter.com/yourhandle" target="_blank" rel="noopener noreferrer" className="text-black hover:underline font-semibold">
                https://x.com/_md_shakil
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
```

8. **Save** (`Ctrl + S`)

---

## PART 6: CREATE PUBLIC ASSET FOLDERS (5 minutes)

### Step 6A: Create public/photos folder

1. **Right-click** on `public` folder
2. Click **New Folder**
3. Name it: `photos`

### Step 6B: Create public/videos folder

1. **Right-click** on `public` folder
2. Click **New Folder**
3. Name it: `videos`

---

## PART 7: CREATE .gitignore (2 minutes)

1. **Right-click** on the project root (portfolio-site)
2. Click **New File**
3. Name it: `.gitignore`
4. **Paste** this code:

```
# Dependencies
node_modules/
.pnp
.pnp.js

# Next.js
/.next/
/out/
.next/

# Production
/build

# Misc
.DS_Store
*.pem
.env.local
.env.development.local
.env.test.local
.env.production.local

# Logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Editor directories and files
.vscode/
.idea/
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?

# OS
.DS_Store
Thumbs.db
```

5. **Save** (`Ctrl + S`)

---

## PART 8: RUN THE PROJECT (5 minutes)

### Step 8A: Open Terminal

1. Press `Ctrl + `` (backtick) to open terminal in VS Code
2. Make sure you're in the `portfolio-site` folder
3. You should see:
```
C:\Users\YourName\...\portfolio-site>
```

### Step 8B: Install Dependencies

Type this command:
```bash
npm install
```

**Wait for installation** - this takes 2-3 minutes. You'll see:
```
added 200 packages
```

### Step 8C: Start Development Server

Type this command:
```bash
npm run dev
```

You should see:
```
> portfolio-site@1.0.0 dev
> next dev

  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
```

### Step 8D: Open Your Site

1. Click on the link `http://localhost:3000` in the terminal
2. Or manually open your browser and go to `http://localhost:3000`
3. You should see your portfolio website!

---

## FINAL FOLDER STRUCTURE

Your project should now look like this:

```
portfolio-site/
├── app/
│   ├── layout.js          ✓ Edited
│   ├── page.js            ✓ Edited
│   ├── globals.css        ✓ Edited
│   ├── favicon.ico
│   ├── about/
│   │   └── page.js        ✓ Created
│   ├── services/
│   │   └── page.js        ✓ Created
│   ├── projects/
│   │   ├── page.js        ✓ Created
│   │   └── [slug]/
│   │       └── page.js    ✓ Created
│   └── contact/
│       └── page.js        ✓ Created
├── components/
│   ├── Header.js          ✓ Created
│   └── Footer.js          ✓ Created
├── lib/
│   └── content.js         ✓ Created
├── public/
│   ├── photos/            ✓ Created (empty)
│   ├── videos/            ✓ Created (empty)
│   └── other files
├── next.config.js         ✓ Edited
├── tailwind.config.js     ✓ Edited
├── postcss.config.js      ✓ Edited
├── package.json           ✓ Edited
├── .gitignore             ✓ Created
└── package-lock.json
```

---

## ✅ CHECKLIST

- [ ] Created `portfolio-site` folder
- [ ] Ran `npx create-next-app@latest . --javascript --tailwind --no-typescript --no-git`
- [ ] Replaced `next.config.js`
- [ ] Replaced `package.json`
- [ ] Replaced `tailwind.config.js`
- [ ] Replaced `postcss.config.js`
- [ ] Replaced `app/globals.css`
- [ ] Replaced `app/layout.js`
- [ ] Replaced `app/page.js`
- [ ] Created `components/Header.js`
- [ ] Created `components/Footer.js`
- [ ] Created `lib/content.js`
- [ ] Created `app/about/page.js`
- [ ] Created `app/services/page.js`
- [ ] Created `app/projects/page.js`
- [ ] Created `app/projects/[slug]/page.js`
- [ ] Created `app/contact/page.js`
- [ ] Created `public/photos/` folder
- [ ] Created `public/videos/` folder
- [ ] Created `.gitignore`
- [ ] Ran `npm install`
- [ ] Ran `npm run dev`
- [ ] Opened `http://localhost:3000`
- [ ] See website working!

---

## 🎉 YOU'RE DONE!

Your portfolio website is now running locally! Visit `http://localhost:3000` to see it.

---

## NEXT STEPS

### 1. Customize Content
Edit `lib/content.js` to add your own:
- Projects
- Services
- About information

### 2. Add Images
Place your project images in:
- `public/photos/project-1.jpg`
- `public/photos/project-2.jpg`
- etc.

Then update the paths in `lib/content.js`

### 3. Add Videos
Place your demo videos in:
- `public/videos/project-1-demo.mp4`
- `public/videos/project-2-demo.mp4`
- etc.

Then update the paths in `lib/content.js`

### 4. Update Branding
Edit:
- `components/Header.js` - Change logo text
- `components/Footer.js` - Change contact info
- `app/layout.js` - Update page titles

### 5. Deploy
When ready to share online:
```bash
npm run build
git push to GitHub
Deploy to Vercel (1 click!)
```

---

## TROUBLESHOOTING

### "npm: command not found"
- Install Node.js from nodejs.org
- Restart VS Code
- Try again

### Port 3000 in use
```bash
npm run dev -- -p 3001
```

### Files not showing
- Check spelling and folder names
- Make sure you saved all files (Ctrl + S)
- Reload the browser (F5)

### CSS not working
- Clear `.next` folder
- Run `npm run dev` again

---

**Congratulations! Your portfolio is live!** 🚀