import type { ProjectReference } from './projects'

export interface Skill {
  id: string
  name: string
  description: string
  context?: string
  projectReferences?: readonly ProjectReference[]
}

export interface SkillCategory {
  id: string
  label: string
  description: string
  skills: readonly Skill[]
}

export const skillsProfile = {
  summary: 'My main practical experience is in database development and AWS infrastructure from my university capstone. I’ve also built projects for coursework and personal interests.',
  interests: 'I’m interested in cybersecurity and continue to learn by building personal projects.',
  coreTechnologies: ['PostgreSQL', 'AWS', 'Python', 'SQL', 'TypeScript', 'Git', 'Prisma ORM'],
  projectReferences: [
    { projectId: 'acca' },
    { projectId: 'haydenos' },
    { projectId: 'movie-roll-bot' },
    { projectId: 'naive-bayes-text-classifier' },
  ],
} as const satisfies {
  summary: string
  interests: string
  coreTechnologies: readonly string[]
  projectReferences: readonly ProjectReference[]
}

export const skillCategories = [
  {
    id: 'cloud',
    label: 'Cloud & Infrastructure',
    description: 'On the ACCA capstone, I focused on the hosted database, deployment configuration and service integration.',
    skills: [
      {
        id: 'amazon-rds',
        name: 'Amazon RDS',
        description: 'I configured and worked with the managed PostgreSQL database that stored the platform’s records.',
        context: 'Database and cloud development',
        projectReferences: [{ projectId: 'acca', sectionId: 'architecture' }],
      },
      {
        id: 'aws-lambda',
        name: 'AWS Lambda',
        description: 'The team ran the Fastify backend on Lambda. I contributed to backend deployment configuration.',
        context: 'Team infrastructure',
        projectReferences: [{ projectId: 'acca', sectionId: 'architecture' }],
      },
      {
        id: 'aws-amplify',
        name: 'AWS Amplify',
        description: 'The team hosted its React frontend on Amplify. I contributed to frontend deployment configuration.',
        context: 'Team infrastructure',
        projectReferences: [{ projectId: 'acca', sectionId: 'architecture' }],
      },
      {
        id: 'amazon-api-gateway',
        name: 'Amazon API Gateway',
        description: 'API Gateway routed requests from the frontend to Lambda. I helped validate workflows across the frontend, API and database.',
        context: 'Team infrastructure',
        projectReferences: [{ projectId: 'acca', sectionId: 'architecture' }],
      },
      {
        id: 'amazon-cognito',
        name: 'Amazon Cognito',
        description: 'I worked on integrating Cognito for application sign-in.',
        context: 'Authentication integration',
        projectReferences: [{ projectId: 'acca', sectionId: 'contributions' }],
      },
      {
        id: 'amazon-ses',
        name: 'Amazon SES',
        description: 'I worked on integrating SES for outgoing application email.',
        context: 'Email integration',
        projectReferences: [{ projectId: 'acca', sectionId: 'contributions' }],
      },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    description: 'I helped design and maintain the data layer for a platform that keeps a history of capstone course revisions.',
    skills: [
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        description: 'I helped design the capstone’s relational schema and maintained migrations for its PostgreSQL database.',
        projectReferences: [{ projectId: 'acca', sectionId: 'database' }],
      },
      {
        id: 'sql',
        name: 'SQL',
        description: 'I worked with SQL in PostgreSQL schema migrations as the capstone’s data model evolved.',
        projectReferences: [{ projectId: 'acca', sectionId: 'database' }],
      },
      {
        id: 'prisma-orm',
        name: 'Prisma ORM',
        description: 'I worked with Prisma to maintain the schema and migrations. The backend used its typed client to access PostgreSQL.',
        projectReferences: [{ projectId: 'acca', sectionId: 'technologies' }],
      },
      {
        id: 'relational-database-design',
        name: 'Relational database design',
        description: 'I helped design tables and relationships for records such as courses, members and universities.',
        projectReferences: [{ projectId: 'acca', sectionId: 'database' }],
      },
      {
        id: 'database-schema-migrations',
        name: 'Database schema migrations',
        description: 'I developed and maintained migrations and coordinated changes with teammates so we could apply them consistently.',
        projectReferences: [{ projectId: 'acca', sectionId: 'learning' }],
      },
      {
        id: 'entity-relationship-diagrams',
        name: 'Entity-relationship diagrams',
        description: 'I created diagrams to document how the platform’s records relate to each other.',
        projectReferences: [{ projectId: 'acca', sectionId: 'database' }],
      },
      {
        id: 'database-integrity-and-version-history',
        name: 'Database integrity and version history',
        description: 'I helped maintain relationships between records using keys and contributed to keeping earlier versions of course information.',
        projectReferences: [{ projectId: 'acca', sectionId: 'database' }],
      },
    ],
  },
  {
    id: 'programming',
    label: 'Programming',
    description: 'Languages I’ve worked with in coursework, team development and personal projects.',
    skills: [
      {
        id: 'python',
        name: 'Python',
        description: 'I used Python to build a Discord movie bot and to implement a text classifier from scratch for university coursework.',
        projectReferences: [
          { projectId: 'movie-roll-bot', sectionId: 'workflow' },
          { projectId: 'naive-bayes-text-classifier', sectionId: 'implementation' },
        ],
      },
      {
        id: 'typescript',
        name: 'TypeScript',
        description: 'The ACCA team used TypeScript in the frontend and API. In HaydenOS, TypeScript checks app, content and state types as I develop the portfolio with help from Codex.',
        projectReferences: [
          { projectId: 'acca', sectionId: 'technologies' },
          { projectId: 'haydenos', sectionId: 'technologies' },
        ],
      },
      {
        id: 'sql',
        name: 'SQL',
        description: 'I used SQL in my capstone database work to make schema changes through PostgreSQL migrations.',
        context: 'University capstone',
        projectReferences: [{ projectId: 'acca', sectionId: 'database' }],
      },
    ],
  },
  {
    id: 'web',
    label: 'Web Development',
    description: 'I worked on deployment and integration for the ACCA team. I use Codex extensively to help implement HaydenOS.',
    skills: [
      {
        id: 'react',
        name: 'React',
        description: 'React powered the ACCA team’s frontend. It also renders the desktop shell, windows and apps in HaydenOS.',
        projectReferences: [
          { projectId: 'acca', sectionId: 'technologies' },
          { projectId: 'haydenos', sectionId: 'technologies' },
        ],
      },
      {
        id: 'node-js',
        name: 'Node.js',
        description: 'The capstone team ran its Fastify API and backend application logic on Node.js.',
        context: 'Team technology stack',
        projectReferences: [{ projectId: 'acca', sectionId: 'technologies' }],
      },
      {
        id: 'fastify',
        name: 'Fastify',
        description: 'The capstone team used Fastify for API routes. I helped test workflows that move between the web interface, API and database.',
        context: 'Team technology stack',
        projectReferences: [{ projectId: 'acca', sectionId: 'architecture' }],
      },
      {
        id: 'rest-apis-and-api-integration',
        name: 'REST APIs and API integration',
        description: 'I helped validate the capstone’s API workflows and integrated TMDB’s movie listings into Movie Roll Bot.',
        projectReferences: [
          { projectId: 'acca', sectionId: 'learning' },
          { projectId: 'movie-roll-bot', sectionId: 'workflow' },
        ],
      },
      {
        id: 'vite',
        name: 'Vite',
        description: 'Vite serves the local HaydenOS preview during development and bundles the static site and assets for GitHub Pages.',
        context: 'AI-assisted personal project',
        projectReferences: [{ projectId: 'haydenos', sectionId: 'architecture' }],
      },
      {
        id: 'tailwind-css',
        name: 'Tailwind CSS',
        description: 'For the HaydenOS interface I designed, Tailwind CSS supplies utility styles alongside the shared Cosmic Glass stylesheets.',
        context: 'AI-assisted personal project',
        projectReferences: [{ projectId: 'haydenos', sectionId: 'technologies' }],
      },
    ],
  },
  {
    id: 'machine-learning',
    label: 'Machine Learning',
    description: 'My university coursework explored how preprocessing and word features affect a text classifier written from scratch in Python.',
    skills: [
      {
        id: 'multinomial-naive-bayes',
        name: 'Multinomial Naive Bayes',
        description: 'I implemented the model in Python using class priors, word counts and log-probability scores.',
        projectReferences: [{ projectId: 'naive-bayes-text-classifier', sectionId: 'implementation' }],
      },
      {
        id: 'text-classification',
        name: 'Text classification',
        description: 'I trained the model to assign biology research abstracts to one of four categories.',
        projectReferences: [{ projectId: 'naive-bayes-text-classifier', sectionId: 'methodology' }],
      },
      {
        id: 'tokenisation-and-preprocessing',
        name: 'Tokenisation and preprocessing',
        description: 'I lowercased and tokenised abstracts, removed non-letter characters and compared different vocabulary filters.',
        projectReferences: [{ projectId: 'naive-bayes-text-classifier', sectionId: 'methodology' }],
      },
      {
        id: 'unigrams-and-bigrams',
        name: 'Unigrams and bigrams',
        description: 'I compared single-word features with a variant that added pairs of adjacent words.',
        projectReferences: [{ projectId: 'naive-bayes-text-classifier', sectionId: 'methodology' }],
      },
      {
        id: 'laplace-smoothing',
        name: 'Laplace smoothing',
        description: 'I used add-one smoothing to give vocabulary terms a nonzero probability in classes where they had not been observed.',
        projectReferences: [{ projectId: 'naive-bayes-text-classifier', sectionId: 'implementation' }],
      },
      {
        id: 'model-evaluation',
        name: 'Model evaluation',
        description: 'I compared validation accuracy for three classifier variants and a majority-class baseline on the same data split.',
        projectReferences: [{ projectId: 'naive-bayes-text-classifier', sectionId: 'results' }],
      },
      {
        id: 'pandas',
        name: 'pandas',
        description: 'I loaded CSV data, summarised class counts and exported test predictions with pandas.',
        projectReferences: [{ projectId: 'naive-bayes-text-classifier', sectionId: 'technologies' }],
      },
      {
        id: 'jupyter-notebook',
        name: 'Jupyter Notebook',
        description: 'I used a notebook to document the classification method alongside its Python implementation and evaluation outputs.',
        projectReferences: [{ projectId: 'naive-bayes-text-classifier', sectionId: 'results' }],
      },
      {
        id: 'scikit-learn',
        name: 'scikit-learn',
        description: 'I used scikit-learn to split the labelled data and calculate validation accuracy for the model I wrote in Python.',
        projectReferences: [{ projectId: 'naive-bayes-text-classifier', sectionId: 'implementation' }],
      },
    ],
  },
  {
    id: 'tools',
    label: 'Development Tools',
    description: 'Tools I’ve used to collaborate, keep track of changes and review project work.',
    skills: [
      {
        id: 'git',
        name: 'Git',
        description: 'I used Git to track capstone work with my team and save approved HaydenOS development checkpoints.',
        projectReferences: [
          { projectId: 'acca', sectionId: 'technologies' },
          { projectId: 'haydenos', sectionId: 'development' },
        ],
      },
      {
        id: 'github',
        name: 'GitHub',
        description: 'I collaborated in the ACCA team’s shared repository and use GitHub to host the HaydenOS source.',
        projectReferences: [
          { projectId: 'acca', sectionId: 'technologies' },
          { projectId: 'haydenos', sectionId: 'technologies' },
        ],
      },
      {
        id: 'jira',
        name: 'Jira',
        description: 'I used Jira to track work with the capstone team.',
        context: 'University capstone',
        projectReferences: [{ projectId: 'acca', sectionId: 'technologies' }],
      },
      {
        id: 'jupyter-notebook',
        name: 'Jupyter Notebook',
        description: 'I used Jupyter Notebook to keep the coursework report, Python code and saved results together.',
        context: 'University coursework',
        projectReferences: [{ projectId: 'naive-bayes-text-classifier', sectionId: 'technologies' }],
      },
      {
        id: 'openai-codex',
        name: 'OpenAI Codex',
        description: 'I use Codex extensively to assist with HaydenOS development. I set project direction, review changes and guide each iteration.',
        context: 'AI-assisted personal project',
        projectReferences: [{ projectId: 'haydenos', sectionId: 'contributions' }],
      },
    ],
  },
  {
    id: 'learning',
    label: 'Currently Learning',
    description: 'Career interests and areas I’d like to explore.',
    skills: [
      {
        id: 'cybersecurity',
        name: 'Cybersecurity',
        description: 'I’m interested in exploring how applications and infrastructure are secured.',
        context: 'Career interest',
      },
    ],
  },
] as const satisfies readonly SkillCategory[]

export type SkillsSectionId = 'overview' | (typeof skillCategories)[number]['id']
