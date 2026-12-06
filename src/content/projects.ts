import haydenosAbout from '../assets/projects/haydenos-about.webp'
import haydenosDesktop from '../assets/projects/haydenos-desktop.webp'
import { capstone } from './profile'
import type { Project, ProjectImage, ProjectLink } from './projectTypes'

const accaImages: readonly ProjectImage[] = []
const accaErImages: readonly ProjectImage[] = []
const accaSupportingLinks: readonly ProjectLink[] = []
const haydenosImages: readonly ProjectImage[] = [
  {
    src: haydenosDesktop,
    alt: 'HaydenOS desktop with a ringed-planet wallpaper, shortcuts at left, widgets at right and a dock along the bottom',
    caption: 'The Cosmic Glass desktop with its shortcuts, widgets and floating dock.',
  },
  {
    src: haydenosAbout,
    alt: 'About Me window on the HaydenOS desktop, showing the Overview with the profile and biography',
    caption: 'The About Me window with the Overview selected.',
  },
]

export const projects = [
  {
    id: 'acca',
    name: capstone.name,
    folderColor: '#a1badf',
    summary: 'A shared home for capstone courses, resources and teaching practices.',
    description: capstone.description,
    year: capstone.year,
    category: 'Academic',
    featured: true,
    status: 'University capstone completed',
    technologies: ['React', 'TypeScript', 'Fastify', 'PostgreSQL', 'Prisma ORM', 'AWS'],
    metadata: [
      { label: 'Team', value: capstone.team },
      { label: 'Team size', value: `${capstone.teamSize} members` },
      { label: 'My focus', value: capstone.focus },
    ],
    sections: [
      {
        id: 'overview',
        label: 'Overview',
        blocks: [
          {
            type: 'text',
            heading: 'Why we built it',
            paragraphs: [
              'Information on capstone course design, delivery and assessment is spread across institutions. Our team built a place for educators to find and share that information, exchange teaching practices and discuss proposals.',
              'The platform was designed to support a community spanning approximately 40 universities across Australasia.',
            ],
          },
          {
            type: 'list',
            heading: 'What the team built',
            items: [
              'Member registration, email verification, verified profiles and a filterable member directory.',
              'Capstone course records with version history, learning outcomes and assessment information.',
              'Resource and publication management, plus proposals with comments.',
              'Administrative moderation, role-based access control and annual review reminders.',
              'Draft and published content workflows.',
            ],
          },
        ],
      },
      {
        id: 'contributions',
        label: 'My Contributions',
        blocks: [
          {
            type: 'list',
            heading: 'Database development',
            items: [
              'Designed the relational database schema and created entity-relationship diagrams.',
              'Developed and maintained PostgreSQL schema migrations and worked with Prisma ORM.',
              'Contributed to course version history and maintaining the integrity of related records.',
            ],
          },
          {
            type: 'list',
            heading: 'Cloud infrastructure and deployment',
            items: [
              'Configured and worked with Amazon RDS, and contributed to AWS infrastructure and application deployment.',
              'Worked on Amazon Cognito authentication integration and Amazon SES email services.',
              'Contributed to deployment configuration for both the frontend and backend.',
            ],
          },
          {
            type: 'list',
            heading: 'Testing and documentation',
            items: [
              'Contributed to system testing and validation.',
              'Prepared technical documentation and architecture presentation materials.',
            ],
          },
        ],
      },
      {
        id: 'architecture',
        label: 'Architecture',
        blocks: [
          {
            type: 'diagram',
            diagram: {
              title: 'Simplified system architecture',
              description: 'Educators use the React site hosted on AWS Amplify. API Gateway routes requests to the Fastify backend on AWS Lambda. Prisma connects the backend to PostgreSQL on Amazon RDS. Cognito supports sign-in and SES handles outgoing email. The diagram shows how the application components interact at a high level.',
              stages: [
                {
                  label: 'Users',
                  nodes: [
                    { id: 'browser', label: 'Web browser', description: 'Educators browse and contribute to the platform through their browsers.' },
                  ],
                  connection: 'Loads website',
                },
                {
                  label: 'Frontend',
                  nodes: [
                    { id: 'amplify', label: 'React on AWS Amplify', description: 'React provides the browser interface and AWS Amplify hosts it.' },
                  ],
                  connection: 'Sends API requests',
                },
                {
                  label: 'Backend',
                  nodes: [
                    { id: 'api-gateway', label: 'Amazon API Gateway', description: 'Receives application API requests and routes them to the backend.', connection: 'Invokes' },
                    { id: 'lambda', label: 'AWS Lambda', description: 'Runs the Node.js and Fastify backend to handle API requests and application logic.' },
                  ],
                  connection: 'Reads and writes',
                },
                {
                  label: 'Data layer',
                  nodes: [
                    { id: 'prisma', label: 'Prisma ORM', description: 'Gives the application a typed interface to the relational data.', connection: 'Queries' },
                    { id: 'rds', label: 'PostgreSQL on Amazon RDS', description: 'Stores records and their relationships in a managed PostgreSQL database.' },
                  ],
                },
              ],
              branches: [
                {
                  label: 'Authentication',
                  connection: 'React frontend uses Cognito for sign-in',
                  node: { id: 'cognito', label: 'Amazon Cognito', description: 'Provides user authentication for the application.' },
                },
                {
                  label: 'Email services',
                  connection: 'Backend uses SES for outgoing email',
                  node: { id: 'ses', label: 'Amazon SES', description: 'Delivers outgoing application email.' },
                },
              ],
            },
          },
        ],
      },
      {
        id: 'database',
        label: 'Database',
        blocks: [
          {
            type: 'text',
            heading: 'Relational design',
            paragraphs: [
              'I helped design the PostgreSQL schema and maintain its migrations. Primary keys identify individual records, while foreign keys link related records and help prevent references to missing data. Keeping different responsibilities in related entities lets the application update one kind of information without changing records that serve a different purpose.',
              'Schema migrations record database changes so the team can apply them consistently. Course version history preserves earlier information as educators update a course, so its design and assessment can be understood over time.',
            ],
          },
          {
            type: 'list',
            heading: 'What the database supports',
            items: [
              'University and member records, including members’ interests.',
              'Capstone courses, version history, learning outcomes and assessments.',
              'Resources, publications, proposals and comments.',
              'Administrative actions, roles and permissions.',
              'Annual review reminders and email verification.',
            ],
          },
          {
            type: 'diagram',
            diagram: {
              title: 'Simplified conceptual data model',
              description: 'This conceptual ER view covers selected relationships in the course records. It shows how courses group historical versions and describe learning outcomes and assessments.',
              stages: [
                {
                  label: 'Course records',
                  nodes: [
                    { id: 'course', label: 'Capstone course', description: 'Describes a capstone course, including its learning outcomes and assessment information.', connection: 'Keeps a history of' },
                    { id: 'course-version', label: 'Course versions', description: 'Preserve earlier course information as the course record changes.' },
                  ],
                },
              ],
              branches: [
                {
                  label: 'Course detail',
                  connection: 'Courses describe',
                  node: { id: 'course-detail', label: 'Learning outcomes and assessments', description: 'Describe what students are expected to learn and how their work is evaluated.' },
                },
              ],
            },
          },
          { type: 'gallery', heading: 'Entity-relationship diagram', images: accaErImages },
          { type: 'links', heading: 'Supporting materials', links: accaSupportingLinks },
        ],
      },
      {
        id: 'technologies',
        label: 'Technologies',
        blocks: [
          {
            type: 'facts',
            heading: 'Frontend',
            items: [
              { label: 'React', value: 'Builds the browser interface from reusable components.' },
              { label: 'TypeScript', value: 'Checks frontend data types and component interfaces during development.' },
              { label: 'AWS Amplify', value: 'Hosts the frontend.' },
            ],
          },
          {
            type: 'facts',
            heading: 'Backend',
            items: [
              { label: 'Node.js', value: 'Runs the backend application code.' },
              { label: 'TypeScript', value: 'Checks types in the API handlers and backend application logic.' },
              { label: 'Fastify', value: 'Defines routes and handles API requests.' },
              { label: 'AWS Lambda', value: 'Runs the serverless backend when invoked.' },
              { label: 'Amazon API Gateway', value: 'Receives requests from the frontend and routes them to Lambda.' },
            ],
          },
          {
            type: 'facts',
            heading: 'Database',
            items: [
              { label: 'PostgreSQL', value: 'Stores relational data and enforces relationships between records.' },
              { label: 'Prisma ORM', value: 'Provides a typed client for querying data and tooling for schema migrations.' },
              { label: 'Amazon RDS', value: 'Hosts the managed PostgreSQL database.' },
            ],
          },
          {
            type: 'facts',
            heading: 'Authentication and email',
            items: [
              { label: 'Amazon Cognito', value: 'Provides user authentication and sign-in.' },
              { label: 'Amazon SES', value: 'Delivers outgoing application email.' },
            ],
          },
          {
            type: 'facts',
            heading: 'Development and collaboration',
            items: [
              { label: 'Git', value: 'Tracks changes across the codebase.' },
              { label: 'GitHub', value: 'Hosts the team’s shared repository.' },
              { label: 'Jira', value: 'Tracks the team’s work.' },
            ],
          },
        ],
      },
      {
        id: 'learning',
        label: 'Challenges & Learning',
        blocks: [
          {
            type: 'text',
            heading: 'Evolving a shared schema',
            paragraphs: ['I gained experience coordinating migrations with teammates and considering how new features affect existing relationships and historical course records.'],
          },
          {
            type: 'text',
            heading: 'Connecting cloud services',
            paragraphs: ['I gained experience managing AWS deployment configuration, integrating authentication and email services, and troubleshooting connectivity between the application and database.'],
          },
          {
            type: 'text',
            heading: 'Validating changes across the stack',
            paragraphs: ['System testing gave me practice following workflows through the frontend, API and database to check how changes behaved together.'],
          },
        ],
      },
      {
        id: 'gallery',
        label: 'Gallery',
        blocks: [
          { type: 'gallery', images: accaImages, emptyMessage: 'No screenshots are available to share yet.' },
        ],
      },
    ],
  },
  {
    id: 'haydenos',
    name: 'HaydenOS',
    folderColor: '#b9a9d8',
    summary: 'A personal portfolio you can explore like a desktop.',
    description: 'I designed my personal portfolio to feel like a desktop operating system in a browser. Visitors can launch apps, explore project folders and move around a desktop environment.',
    year: 2026,
    category: 'Personal',
    featured: false,
    status: 'In development',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Zustand'],
    links: [
      { label: 'GitHub repository', href: 'https://github.com/oH4yden/oH4yden.github.io' },
    ],
    sections: [
      {
        id: 'overview',
        label: 'Overview',
        blocks: [
          {
            type: 'text',
            heading: 'Why I built it',
            paragraphs: ['I wanted to make a portfolio that feels interactive and memorable and gives visitors a sense of my interests and personality.'],
          },
          {
            type: 'list',
            heading: 'What you can use now',
            items: [
              'A Cosmic Glass desktop with original application icons, a floating dock, widgets and a skippable startup animation.',
              'Draggable, resizable desktop windows with minimise, maximise and restore controls.',
              'Welcome, About Me, Settings, the Projects library, a Technical Skills app with project references, and a Résumé PDF viewer.',
              'A Contact app with public contact details, copyable email and a shortcut into Résumé.',
              'A photo-led My Life explorer with hobby introductions that About Me can open directly.',
              'A Gym & Fitness page with a shared photo lightbox and native playback for supplied lifting clips.',
              'A mobile Home screen and an app layout that uses the available viewport.',
              'Browser-local preferences for widgets and animation, keyboard controls, support for system reduced motion and accommodations for high-contrast mode.',
            ],
          },
        ],
      },
      {
        id: 'contributions',
        label: 'My Contributions',
        blocks: [
          {
            type: 'text',
            heading: 'Working with OpenAI Codex',
            paragraphs: [
              'I set the project direction, made design decisions, provided the personal content and gave feedback as I reviewed each iteration.',
              'I use OpenAI Codex extensively to assist with implementation and refinement throughout the project.',
            ],
          },
        ],
      },
      {
        id: 'architecture',
        label: 'Architecture',
        blocks: [
          {
            type: 'diagram',
            diagram: {
              title: 'From desktop shortcut to app window',
              description: 'The React shell uses the app registry for shortcuts, menus and app definitions. Zustand tracks window state, and the window manager uses the registry to render the matching app. A separate preference store saves settings in the browser. Shared tokens, styles and icons give the desktop and apps a consistent appearance.',
              stages: [
                {
                  label: 'Interface',
                  nodes: [
                    { id: 'react-shell', label: 'React desktop shell', description: 'Renders the desktop, dock, menus and mobile Home screen.' },
                  ],
                  connection: 'Looks up apps',
                },
                {
                  label: 'App definitions',
                  nodes: [
                    { id: 'registry', label: 'Application registry', description: 'Defines app identities, the components to render and window size constraints.' },
                  ],
                  connection: 'Provides app definitions',
                },
                {
                  label: 'Window management',
                  nodes: [
                    { id: 'window-store', label: 'Zustand window store', description: 'Tracks open windows, focus, geometry and window controls.', connection: 'Provides window state' },
                    { id: 'window-manager', label: 'Window manager', description: 'Uses window state and the registry to place and render each app.' },
                  ],
                  connection: 'Renders application views',
                },
                {
                  label: 'App views',
                  nodes: [
                    { id: 'app-view', label: 'Application content', description: 'App components render in the desktop window frame or the mobile workspace.' },
                  ],
                },
              ],
              branches: [
                {
                  label: 'Preferences',
                  connection: 'Saves settings',
                  node: { id: 'browser-storage', label: 'Browser localStorage', description: 'Persists widget visibility and motion preferences between visits.' },
                },
                {
                  label: 'Design system',
                  connection: 'Styles the shell and apps',
                  node: { id: 'shared-styles', label: 'Cosmic Glass', description: 'Shares design tokens, a palette and original app icons across the interface.' },
                },
              ],
            },
          },
          {
            type: 'text',
            heading: 'Static hosting',
            paragraphs: ['Vite bundles the site into static files and uses relative asset paths so the build can load from a GitHub Pages subdirectory.'],
          },
        ],
      },
      {
        id: 'technologies',
        label: 'Technologies',
        blocks: [
          {
            type: 'facts',
            heading: 'Interface and build',
            items: [
              { label: 'React', value: 'Renders the desktop shell, windows and individual apps.' },
              { label: 'TypeScript', value: 'Checks app, content and state types during development.' },
              { label: 'Vite', value: 'Runs the local development server and bundles the static site and assets.' },
              { label: 'Tailwind CSS', value: 'Provides utility styles alongside the Cosmic Glass stylesheets and shared tokens.' },
              { label: 'Lucide', value: 'Supplies control and navigation icons, including window and menu controls.' },
            ],
          },
          {
            type: 'facts',
            heading: 'State and interaction',
            items: [
              { label: 'Zustand', value: 'Manages window state and user preferences.' },
              { label: 'Motion', value: 'Animates window transitions and respects reduced-motion preferences.' },
              { label: 'React Rnd', value: 'Handles dragging and resizing desktop windows.' },
            ],
          },
          {
            type: 'facts',
            heading: 'Testing and version control',
            items: [
              { label: 'Vitest', value: 'Tests behaviour such as window state, preferences and application navigation.' },
              { label: 'Git', value: 'Tracks changes and saves approved development checkpoints.' },
              { label: 'GitHub', value: 'Hosts the project repository.' },
            ],
          },
        ],
      },
      {
        id: 'development',
        label: 'Development Process',
        blocks: [
          {
            type: 'text',
            heading: 'How I iterate',
            paragraphs: [
              'I started with the desktop shell and window controls, then refined the Cosmic Glass visual identity before building individual apps.',
              'I review screenshots from the browser, refine the layout and interactions, and validate the behaviour at different window sizes. Approved checkpoints are saved through Git.',
            ],
          },
          {
            type: 'list',
            heading: 'Planned work',
            items: ['Detailed hobby sections and Gallery experiences are planned for later phases.'],
          },
        ],
      },
      {
        id: 'gallery',
        label: 'Gallery',
        blocks: [
          { type: 'gallery', images: haydenosImages, emptyMessage: 'No screenshots are available yet.' },
        ],
      },
    ],
  },
  {
    id: 'movie-roll-bot',
    name: 'Movie Roll Bot',
    folderColor: '#cbb17d',
    summary: 'A Discord bot for picking movies and keeping a list of favourites.',
    description: 'Movie Roll Bot picks a random title from TMDB’s popular movies and posts it to Discord with its release year and a poster when one is available. A heart reaction saves the title to the user’s liked list for the current session.',
    year: 2026,
    category: 'Personal',
    featured: false,
    status: 'Source available',
    technologies: ['Python', 'discord.py', 'aiohttp', 'TMDB API'],
    links: [{ label: 'GitHub repository', href: 'https://github.com/oH4yden/movie-roll-bot' }],
    sections: [
      {
        id: 'overview',
        label: 'Overview',
        blocks: [
          {
            type: 'text',
            heading: 'Why I built it',
            paragraphs: ['I built the bot to make choosing a movie together more fun. It started with a random movie command and grew to include posters, reaction-based likes and personal lists.'],
          },
          {
            type: 'list',
            heading: 'What it does',
            items: [
              'Suggests a movie and displays the title, release year and available poster in a Discord embed.',
              'Saves a movie with a heart reaction and skips duplicates in each user’s list.',
              'Lists your own or another member’s likes and lets you remove items from your list by number.',
            ],
          },
        ],
      },
      {
        id: 'commands',
        label: 'Commands',
        blocks: [
          {
            type: 'facts',
            items: [
              { label: '$hello', value: 'Asks the bot to reply so you can check that it is online.' },
              { label: '$roll', value: 'Picks a random popular movie from TMDB and adds a heart reaction to its message.' },
              { label: '$likes', value: 'Shows your numbered list of liked movies.' },
              { label: '$likes @user', value: 'Shows the mentioned member’s liked movie list.' },
              { label: '$remove <number>', value: 'Removes the movie at that position in your list.' },
              { label: '$unlike <number>', value: 'Runs the same removal command.' },
              { label: '$help', value: 'Lists the available commands.' },
            ],
          },
        ],
      },
      {
        id: 'workflow',
        label: 'How It Works',
        blocks: [
          {
            type: 'text',
            heading: 'From a roll to a reaction',
            paragraphs: [
              'On a roll, the bot requests a randomly selected page from TMDB’s popular-movies endpoint, picks a title from the response and sends the embed. It records the movie against the ID of the Discord message it posted.',
              'A heart reaction uses that message ID to look up the original movie. Likes are grouped by Discord user ID, and the bot checks the TMDB movie ID before adding a title. This keeps later reactions tied to the right roll and prevents duplicate entries.',
              'The bot keeps its rolls and liked lists in memory. A restart clears them.',
            ],
          },
          { type: 'links', links: [{ label: 'View bot implementation', href: 'https://github.com/oH4yden/movie-roll-bot/blob/7dee7d74b322f75b52291874f43909f9086b54b1/bot.py' }] },
        ],
      },
      {
        id: 'technologies',
        label: 'Technologies',
        blocks: [
          {
            type: 'facts',
            items: [
              { label: 'Python', value: 'Runs the command handlers, movie selection and in-memory lists.' },
              { label: 'discord.py', value: 'Connects to Discord and handles commands, embeds and reaction events.' },
              { label: 'aiohttp', value: 'Makes asynchronous requests to TMDB.' },
              { label: 'TMDB API', value: 'Supplies popular movie listings, release dates and poster paths.' },
              { label: 'python-dotenv', value: 'Loads local credentials into the environment.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'naive-bayes-text-classifier',
    name: 'Naive Bayes Text Classifier',
    folderColor: '#9fbdad',
    summary: 'A from-scratch Python model that classifies biology research abstracts.',
    description: 'This university coursework project uses multinomial Naive Bayes to classify biology research abstracts into Archaea, Bacteria, Eukaryota or Virus. It compares a majority-class baseline with three variants of a Python classifier built from scratch.',
    year: 2026,
    category: 'Academic',
    featured: false,
    status: 'Notebook available',
    technologies: ['Python', 'Jupyter', 'pandas', 'scikit-learn'],
    links: [{ label: 'GitHub repository', href: 'https://github.com/oH4yden/naive-bayes-text-classifier' }],
    sections: [
      {
        id: 'overview',
        label: 'Overview',
        blocks: [
          {
            type: 'text',
            heading: 'Purpose',
            paragraphs: ['The coursework applied the document classification method taught in class and tested how different ways of representing the abstracts affected predictions.'],
          },
          {
            type: 'list',
            heading: 'What the notebook does',
            items: [
              'Builds a vocabulary and estimates class priors and word probabilities from training data.',
              'Compares single words, adjacent word pairs, and the effect of removing common and rare words.',
              'Evaluates models on a shared validation split and exports test-set predictions to CSV.',
            ],
          },
        ],
      },
      {
        id: 'methodology',
        label: 'Methodology',
        blocks: [
          {
            type: 'text',
            heading: 'A shared validation split',
            paragraphs: ['The notebook splits 4,000 labelled abstracts into 3,200 training and 800 validation examples with a fixed random seed of 99. All four models use that same split. The baseline always predicts the most common class in training.'],
          },
          {
            type: 'facts',
            heading: 'Text representations',
            items: [
              { label: 'Standard', value: 'Lowercases the text, removes non-letter characters and drops single-letter tokens. Uses individual words and keeps every term seen in training.' },
              { label: 'Unigrams and bigrams', value: 'Adds adjacent word pairs and keeps terms that appear in at least two training abstracts.' },
              { label: 'Improved', value: 'Uses individual words, removes stop words and keeps terms that appear in at least two training abstracts.' },
            ],
          },
        ],
      },
      {
        id: 'implementation',
        label: 'Implementation',
        blocks: [
          {
            type: 'text',
            heading: 'Counting words and scoring classes',
            paragraphs: [
              'The classifier counts how often each word appears in each class and estimates class priors from the proportion of training abstracts in each class. Add-one Laplace smoothing gives a nonzero probability to vocabulary terms that never appeared in a particular class.',
              'At prediction time, it adds the log prior and the log probabilities for the abstract’s in-vocabulary words, then selects the class with the highest score. The model logic is implemented in Python. Scikit-learn handles the data split and computes accuracy.',
            ],
          },
        ],
      },
      {
        id: 'results',
        label: 'Results',
        blocks: [
          {
            type: 'facts',
            heading: 'Validation accuracy',
            items: [
              { label: 'Majority-class baseline', value: '54.8%' },
              { label: 'Standard Naive Bayes', value: '94.9%' },
              { label: 'Unigrams and bigrams', value: '92.3%' },
              { label: 'Improved Naive Bayes', value: '95.8%' },
            ],
          },
          {
            type: 'text',
            heading: 'What the comparison showed',
            paragraphs: [
              'On this split, the bigram variant scored below the standard model. The best result came from using individual words and filtering common and rare terms. The notebook retrained that variant on all 4,000 labelled abstracts and saved predictions for 1,000 test abstracts.',
              'These figures come from the notebook’s saved validation outputs, rounded to one decimal place. The original coursework datasets are outside the public repository.',
            ],
          },
          { type: 'links', links: [{ label: 'View notebook and saved outputs', href: 'https://github.com/oH4yden/naive-bayes-text-classifier/blob/b37752f5def3652ef2f60b170fc6fe90f82498f4/naive_bayes_classifier.ipynb' }] },
        ],
      },
      {
        id: 'technologies',
        label: 'Technologies',
        blocks: [
          {
            type: 'facts',
            items: [
              { label: 'Python', value: 'Implements text processing, class and word counts, and log-probability scoring.' },
              { label: 'Jupyter Notebook', value: 'Combines the coursework report, implementation and saved evaluation outputs.' },
              { label: 'pandas', value: 'Loads CSV data, summarises class counts and exports predictions.' },
              { label: 'scikit-learn', value: 'Splits the labelled data and calculates validation accuracy.' },
            ],
          },
        ],
      },
    ],
  },
] as const satisfies readonly Project[]

export type ProjectId = (typeof projects)[number]['id']

export type ProjectReference = {
  [Entry in (typeof projects)[number] as Entry['id']]: {
    projectId: Entry['id']
    sectionId?: Entry['sections'][number]['id']
  }
}[ProjectId]
