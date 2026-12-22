// ============================================================================
// PORTFOLIO DATA — EDIT THIS FILE TO UPDATE YOUR PORTFOLIO!
// Whenever you learn a new skill or finish a new project, just add it here.
// ============================================================================

export const profile = {
  name: 'Osama Shousha',
  role: 'Frontend Developer',
  tagline:
    'Building clean, responsive web applications with React, modern JavaScript, and thoughtful UI.',
  status: 'Open to internships & junior frontend roles',
  location: 'Sweden',
  emails: ['osamashousha@hotmail.com', 'osamashousha1@gmail.com'],
  githubUrl: 'https://github.com/OsamaShousha?tab=repositories',
  linkedinUrl: 'https://www.linkedin.com/in/osama-shousha/',
  about: [
    "I'm a frontend developer focused on turning ideas into clean, interactive web interfaces. Right now I build component-driven apps with React, Vite, and modern JavaScript (ES6+), and I enjoy working with real APIs and responsive CSS.",
    'I also have hands-on experience collaborating in Agile/Scrum teams using Git, GitHub, sprint planning, and daily standups. I am continuously expanding my toolkit and adding new skills and projects here as I grow.',
  ],
  highlights: [
    { label: 'Primary Stack', value: 'React + Vite' },
    { label: 'Collaboration', value: 'Git & Scrum' },
    { label: 'Focus', value: 'Clean UI & APIs' },
  ],
}

// ----------------------------------------------------------------------------
// SKILLS — Add new skills to any category below, or add a new category!
// ----------------------------------------------------------------------------
export const skillGroups = [
  {
    title: 'Frontend Core',
    description: 'Solid foundation in semantic markup, modern layouts, and JavaScript.',
    skills: [
      { name: 'HTML5', level: 'Comfortable' },
      { name: 'CSS3 (Flexbox & Grid)', level: 'Comfortable' },
      { name: 'Responsive Design', level: 'Comfortable' },
      { name: 'JavaScript (ES6+)', level: 'Comfortable' },
      { name: 'DOM Manipulation', level: 'Comfortable' },
    ],
  },
  {
    title: 'React & Modern JS',
    description: 'Building reusable UI components, managing state, and fetching data.',
    skills: [
      { name: 'React', level: 'Active' },
      { name: 'Vite', level: 'Active' },
      { name: 'Components & Props', level: 'Active' },
      { name: 'React Hooks (useState, useEffect, useRef)', level: 'Active' },
      { name: 'REST APIs & Async/Await', level: 'Active' },
      { name: 'Array Methods (.map, .filter)', level: 'Active' },
    ],
  },
  {
    title: 'Tools & Workflow',
    description: 'Everyday developer tools and team collaboration habits.',
    skills: [
      { name: 'Git & GitHub', level: 'Comfortable' },
      { name: 'Vercel & Netlify', level: 'Active' },
      { name: 'Agile / Scrum', level: 'Team Experience' },
      { name: 'VS Code', level: 'Daily Driver' },
      { name: 'ESLint & DevTools', level: 'Active' },
    ],
  },
]

// ----------------------------------------------------------------------------
// LEARNING ROADMAP — Move items up to `skillGroups` as you master them!
// ----------------------------------------------------------------------------
export const learningNext = [
  'TypeScript',
  'Tailwind CSS',
  'React Router',
  'Testing (Vitest)',
  'Node.js & Backend APIs',
]

// ----------------------------------------------------------------------------
// PROJECTS — Add new projects to the top of this array!
// Categories: 'React' | 'Team & Web'
// ----------------------------------------------------------------------------
export const projects = [
  {
    id: 'todo-app',
    title: 'Persistent To-Do App',
    category: 'React',
    accent: 'emerald',
    shortDesc:
      'React & Vite task manager with full CRUD functionality and persistent localStorage storage so tasks stay saved across reloads.',
    highlights: [
      'Uses useState lazy initialization and useEffect to sync with localStorage',
      'Clean modular component structure (Form, List, and state handlers)',
      'Deployed live on Vercel',
    ],
    tech: ['React', 'Vite', 'localStorage', 'Hooks', 'Vercel'],
    githubUrl: 'https://github.com/OsamaShousha/toDoApp',
    liveUrl: 'https://to-do-app-phi-ivory.vercel.app/',
  },
  {
    id: 'react-api-explorer',
    title: 'Product Fetching App',
    category: 'React',
    accent: 'cyan',
    shortDesc:
      'React + Vite app fetching and displaying live product titles and prices from the DummyJSON API with proper async error handling.',
    highlights: [
      'Fetches live product data using fetch(), async/await, and try/catch/finally',
      'Manages loading and data state with useState and useEffect',
      'Renders dynamic product cards with Array.map(), deployed on Netlify',
    ],
    tech: ['React', 'Vite', 'Fetch API', 'Async/Await', 'Netlify'],
    githubUrl: 'https://github.com/OsamaShousha/react-fetch-api',
    liveUrl: 'https://splendorous-rabanadas-b8b467.netlify.app/',
  },
  {
    id: 'techstore-2',
    title: 'TechStore 2',
    category: 'React',
    accent: 'violet',
    shortDesc:
      'Interactive tech product storefront built with React, modern JavaScript, React Hooks, and Vite.',
    highlights: [
      'Interactive product browsing built with React Hooks and clean UI',
      'Fast Vite build setup with responsive layout styling',
      'Deployed live on Netlify',
    ],
    tech: ['React', 'JavaScript (ES6+)', 'Hooks', 'Vite', 'Netlify'],
    githubUrl: 'https://github.com/OsamaShousha?tab=repositories',
    liveUrl: 'https://voluble-chaja-0626dd.netlify.app/',
  },
  {
    id: 'techstore-ecommerce',
    title: 'TechStore – E-Commerce Page',
    category: 'React',
    accent: 'cyan',
    shortDesc:
      'Responsive e-commerce product page built with reusable React components, props, Array.map(), and the spread operator.',
    highlights: [
      'Modular storefront layout with reusable product card components',
      'Clean props passing and data rendering using .map() and spread syntax',
      'Deployed live on Netlify',
    ],
    tech: ['React', 'Props', 'JavaScript (ES6+)', 'CSS3', 'Netlify'],
    githubUrl: 'https://github.com/OsamaShousha/React',
    liveUrl: 'https://beamish-lollipop-5dc26e.netlify.app/',
  },
  {
    id: 'kafe-commit',
    title: 'Kafé Commit',
    category: 'Team & Web',
    accent: 'amber',
    shortDesc:
      'Collaborative Agile/Scrum team project building a complete café landing page with daily specials, events, allergy info, and loyalty features.',
    highlights: [
      'Built in a 4-person Scrum team with sprint goals and daily standups',
      'Implemented key landing page sections and collaborated via Git & GitHub',
      'Clean, structured HTML & CSS focused on clear customer information',
    ],
    tech: ['HTML5', 'CSS3', 'Git & GitHub', 'Scrum'],
    githubUrl: 'https://github.com/emiliajansson97/Gruppexamination-2',
    liveUrl: '',
  },
  {
    id: 'hooks-forms-lab',
    title: 'React Hooks & Forms Lab',
    category: 'React',
    accent: 'emerald',
    shortDesc:
      'Interactive React practice project exploring controlled user/login forms, input auto-focusing, and component state management.',
    highlights: [
      'Built controlled form inputs with React useState management',
      'Implemented DOM focus control using the useRef hook',
      'Structured clean, reusable form components in Vite',
    ],
    tech: ['React', 'useState', 'useRef', 'Vite'],
    githubUrl: 'https://github.com/OsamaShousha/React/blob/main/useState/use12/UserForm12.jsx',
    liveUrl: '',
  },
]
