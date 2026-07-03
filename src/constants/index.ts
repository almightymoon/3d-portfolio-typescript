// Contains constant data for using in website
// ! Don't remove anything from here if not sure

import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  threejs,
  project1,
  project2,
  project3,
  project4,
  project5,
  project6,
  user1,
  user2,
  user3,
  youtube,
  linkedin,
  twitter,
  github,
} from "../assets";

// Navbar Links
export const NAV_LINKS = [
  {
    id: "about",
    title: "About",
    link: null,
  },
  {
    id: "work",
    title: "Work",
    link: null,
  },
  {
    id: "contact",
    title: "Contact",
    link: null,
  },
  {
    id: "source-code",
    title: "Source Code",
    link: "https://github.com/almightymoon/3d-portfolio-typescript",
  },
] as const;

// Services
export const SERVICES = [
  {
    title: "DevOps Engineer",
    icon: web,
  },
  {
    title: "Full-Stack Developer",
    icon: mobile,
  },
  {
    title: "Cloud & Kubernetes",
    icon: backend,
  },
  {
    title: "AI / RAG Systems",
    icon: creator,
  },
] as const;

// Technologies
export const TECHNOLOGIES = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
] as const;

// Experiences
export const EXPERIENCES = [
  {
    title: "React.js Developer",
    company_name: "Starbucks",
    icon: starbucks,
    iconBg: "#383E56",
    date: "March 2020 - April 2021",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "React Native Developer",
    company_name: "Tesla",
    icon: tesla,
    iconBg: "#E6DEDD",
    date: "Jan 2021 - Feb 2022",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Web Developer",
    company_name: "Shopify",
    icon: shopify,
    iconBg: "#383E56",
    date: "Jan 2022 - Jan 2023",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Full stack Developer",
    company_name: "Meta",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "Jan 2023 - Present",
    points: [
      "Developing and maintaining web applications using React.js and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
] as const;

// Testimonials
export const TESTIMONIALS = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: user1,
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: user2,
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: user3,
  },
] as const;

// Projects
export const PROJECTS = [
  {
    name: "Microservice Starter",
    description:
      "Production-ready full-stack microservice with FastAPI, Next.js, Docker, Kubernetes, Helm, and GitHub Actions CI/CD.",
    tags: [
      { name: "fastapi", color: "blue-text-gradient" },
      { name: "kubernetes", color: "green-text-gradient" },
      { name: "docker", color: "pink-text-gradient" },
    ],
    image: project1,
    source_code_link: "https://github.com/almightymoon/microservice-starter",
    live_site_link: "https://github.com/almightymoon/microservice-starter",
  },
  {
    name: "DevOps Dashboard",
    description:
      "Real-time monitoring dashboard built with Next.js, Prometheus metrics, and service health visualization.",
    tags: [
      { name: "nextjs", color: "blue-text-gradient" },
      { name: "prometheus", color: "green-text-gradient" },
      { name: "tailwindcss", color: "pink-text-gradient" },
    ],
    image: project2,
    source_code_link: "https://github.com/almightymoon/devops-dashboard",
    live_site_link: "https://github.com/almightymoon/devops-dashboard",
  },
  {
    name: "AI RAG Starter",
    description:
      "Production RAG API with FastAPI, ChromaDB vector search, and OpenAI-compatible LLM integration.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "chromadb", color: "green-text-gradient" },
      { name: "fastapi", color: "pink-text-gradient" },
    ],
    image: project3,
    source_code_link: "https://github.com/almightymoon/ai-rag-starter",
    live_site_link: "https://github.com/almightymoon/ai-rag-starter",
  },
  {
    name: "Terraform AWS Platform",
    description:
      "Modular AWS infrastructure as code — VPC, EKS, RDS modules with Terraform and CI validation.",
    tags: [
      { name: "terraform", color: "blue-text-gradient" },
      { name: "aws", color: "green-text-gradient" },
      { name: "eks", color: "pink-text-gradient" },
    ],
    image: project4,
    source_code_link: "https://github.com/almightymoon/terraform-aws-platform",
    live_site_link: "https://github.com/almightymoon/terraform-aws-platform",
  },
  {
    name: "K8s GitOps Demo",
    description:
      "End-to-end GitOps workflow with ArgoCD, Kustomize, Helm overlays, and manifest validation in CI.",
    tags: [
      { name: "argocd", color: "blue-text-gradient" },
      { name: "kustomize", color: "green-text-gradient" },
      { name: "helm", color: "pink-text-gradient" },
    ],
    image: project5,
    source_code_link: "https://github.com/almightymoon/k8s-gitops-demo",
    live_site_link: "https://github.com/almightymoon/k8s-gitops-demo",
  },
  {
    name: "LLM Agent Starter",
    description:
      "Lightweight LLM agent with tool calling, ReAct loop, CLI, and FastAPI endpoints for automation.",
    tags: [
      { name: "python", color: "blue-text-gradient" },
      { name: "openai", color: "green-text-gradient" },
      { name: "agents", color: "pink-text-gradient" },
    ],
    image: project6,
    source_code_link: "https://github.com/almightymoon/llm-agent-starter",
    live_site_link: "https://github.com/almightymoon/llm-agent-starter",
  },
] as const;

export const SOCIALS = [
  {
    name: "GitHub",
    icon: github,
    link: "https://github.com/almightymoon",
  },
  {
    name: "Linkedin",
    icon: linkedin,
    link: "https://github.com/almightymoon",
  },
  {
    name: "Twitter",
    icon: twitter,
    link: "https://github.com/almightymoon",
  },
  {
    name: "YouTube",
    icon: youtube,
    link: "https://github.com/almightymoon",
  },
] as const;
