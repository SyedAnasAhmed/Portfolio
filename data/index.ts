export const site = {
  name: "Syed Anas Ahmed",
  shortName: "Anas",
  role: "Full-Stack Software Engineer",
  location: "Karachi, Pakistan",
  experience: "~1.5 years",
  company: "Salsoft Technologies",
  email: "syedanasahmed412@gmail.com",
  resume:
    "https://drive.google.com/file/d/1_zL9ll3p2xKhrUDBNdw7YDZq5mFBxodW/view?usp=drivesdk",
  github: "https://github.com/SyedAnasAhmed",
  linkedin: "https://www.linkedin.com/in/syedanasahmed412",
};

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Experience", link: "#experience" },
  { name: "Work", link: "#work" },
  { name: "Skills", link: "#skills" },
  { name: "Education", link: "#education" },
  { name: "Contact", link: "#contact" },
];

export const hero = {
  eyebrow: "Full-Stack Software Engineer · AI · Karachi, Pakistan",
  headline: "Building full-stack products and AI-powered experiences.",
  headlineAccent: "AI-powered experiences.",
  body: "I’m Anas, a full-stack software engineer focused on reliable web products and AI-integrated applications—from APIs and clients through to RAG, LLM, and GenAI features.",
  current: "Currently at Salsoft Technologies",
};

export const about = {
  kicker: "01 — About",
  title: "Engineering with range, not just a stack.",
  paragraphs: [
    "I work as a full-stack software engineer at Salsoft Technologies, with around 1.5 years of professional experience. Most days I move between backend APIs, web and mobile clients, and the AI integrations that actually make a feature usable.",
    "I write a lot of Node.js and TypeScript, ship React and React Native interfaces, and use Python/FastAPI when a service needs an AI or ML layer. That includes practical RAG and LLM work—not just calling an API and hoping for the best.",
    "I like owning a feature when the spec is incomplete: making a technical call, documenting the contract, and getting the frontend, backend, data, and model layer talking to each other. I’m currently pursuing an MS in Computer Science at IBA Karachi.",
  ],
  snapshot: [
    { label: "Role", value: "Full-Stack Software Engineer" },
    { label: "Company", value: "Salsoft Technologies" },
    { label: "Experience", value: "~1.5 years" },
    { label: "Location", value: "Karachi, Pakistan" },
    { label: "Focus", value: "Full-stack · AI / GenAI" },
    { label: "Studying", value: "MS CS, IBA Karachi" },
  ],
};

export const experience = [
  {
    id: "salsoft",
    company: "Salsoft Technologies",
    title: "Software Engineer",
    period: "2025 – Present",
    location: "Karachi, Pakistan",
    summary:
      "Full-stack and AI-integrated engineering across backend APIs, web and mobile clients, and third-party services—often with incomplete specs and more than one project in flight.",
    points: [
      "Build and maintain backend APIs in Node.js, Express, and TypeScript.",
      "Work across web and React Native integrations with MongoDB, PostgreSQL, and MySQL.",
      "Ship reusable backend modules and help other developers with API contracts, Postman, and backend debugging.",
      "Integrate third-party and AI APIs, and make technical decisions when detailed specifications are not available.",
      "Contribute to development workflow improvements while shipping under tight deadlines.",
    ],
    tags: [
      "Node.js",
      "Express",
      "TypeScript",
      "React",
      "React Native",
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "REST APIs",
      "AI APIs",
    ],
  },
  {
    id: "kodexo",
    company: "Kodexo Labs",
    title: "AI Intern · Future Innovators Program",
    period: "Previous",
    location: "",
    summary:
      "Hands-on AI application development: RAG pipelines, LLM features, and the backend/frontend work required to put them in a product.",
    points: [
      "Built LLM applications with FastAPI, LangChain, and Next.js.",
      "Worked on RAG systems, vector databases, and generative AI features backed by PostgreSQL and MongoDB.",
      "Explored agentic AI patterns inside real application workflows rather than isolated prompt demos.",
    ],
    tags: [
      "FastAPI",
      "Next.js",
      "LangChain",
      "RAG",
      "LLMs",
      "Vector DBs",
      "PostgreSQL",
      "MongoDB",
    ],
  },
];

export const education = [
  {
    id: "iba",
    school: "IBA Karachi",
    degree: "Master's in Computer Science",
    period: "Aug 2026 – Present",
    note: "Current graduate studies alongside professional work.",
  },
  {
    id: "duet",
    school: "Dawood University of Engineering & Technology",
    degree: "BS Computer Science",
    period: "2021 – 2025",
    note: "Undergraduate foundation in software engineering and systems.",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "React Native",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Material UI",
      "Chakra UI",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "Python",
      "FastAPI",
      "REST APIs",
      "JWT / authentication",
    ],
  },
  {
    title: "AI / GenAI",
    items: [
      "LLM applications",
      "RAG",
      "LangChain",
      "Vector databases",
      "Generative AI",
      "AI API integration",
      "Agentic AI concepts",
    ],
  },
  {
    title: "Databases",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Prisma", "Mongoose"],
  },
  {
    title: "DevOps / Tools",
    items: [
      "Git",
      "GitHub",
      "GitHub Actions",
      "Vercel",
      "AWS EC2",
      "Nginx",
      "Postman",
      "cPanel",
    ],
  },
];

export const featuredProject = {
  title: "AgroSense",
  tagline: "Diagnose. Grow. Connect.",
  description:
    "An AI-powered mobile platform for smarter crop management, combining crop disease diagnosis with an agriculture marketplace, community Q&A and weather information.",
  role: "Solo-built product — designed, trained, and shipped independently as a final-year project.",
  problem:
    "Crop disease is hard to catch early without a specialist on site, and farmers still have to jump between diagnosis, market information, weather, and community advice.",
  solution:
    "A single mobile app that classifies disease from a camera photo, then keeps marketplace, Q&A, weather, and profiles in the same product.",
  technology:
    "React Native and Expo on the client, Node.js and MongoDB for product APIs, FastAPI serving a MobileNetV3 Small classifier.",
  result:
    "Tested across 500+ real images, with roughly sub-second inference during testing, covering tomato, guava, rice, cotton, and mango.",
  stack: [
    "React Native",
    "Expo Router",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "FastAPI",
    "MobileNetV3 Small",
  ],
  crops: ["Tomato", "Guava", "Rice", "Cotton", "Mango"],
  features: [
    "Camera-based crop disease diagnosis",
    "AI/ML image classification",
    "Agriculture marketplace",
    "Community Q&A",
    "Weather information",
    "User profiles",
  ],
};

export const selectedProjects = [
  {
    id: "ai-image-generator",
    title: "AI Image Generator",
    description:
      "MERN app that turns a text prompt into an image through the OpenAI API, with a straightforward generation and gallery flow.",
    img: "/DALL-Eclone.png",
    stack: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    href: "https://github.com/SyedAnasAhmed/AI_IMAGE_GENEREATOR-MERN.git",
  },
  {
    id: "project-dashboard",
    title: "Project Management Dashboard",
    description:
      "A compact Next.js dashboard for tracking work, with a practical layout rather than a full project-management suite.",
    img: "/Task-Frontend.png",
    stack: ["Next.js", "Chakra UI", "MongoDB"],
    href: "https://github.com/SyedAnasAhmed/nextjs-dashboard.git",
  },
  {
    id: "ecommerce",
    title: "E-Commerce Application",
    description:
      "A MERN storefront focused on a clean shopping path: browsing, product detail, and a familiar e-commerce layout.",
    img: "/noonclone ss.png",
    stack: ["React", "Node.js", "MongoDB", "Material UI"],
    href: "https://github.com/SyedAnasAhmed/task-MERN.git",
  },
  {
    id: "miami-vice",
    title: "Miami Vice Website",
    description:
      "A 40th-anniversary event site with schedule details, an interactive countdown, and straightforward navigation.",
    img: "/miami-vice-ss.png",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    href: "https://github.com/SyedAnasAhmed/ReactJs-task.git",
  },
];

export const howIWork = [
  {
    step: "01",
    title: "Clarify the actual constraint",
    body: "I start with the user problem, the data we have, and the smallest version that still works. When a spec is thin, I make a technical call and write down the contract so the rest of the team can move.",
  },
  {
    step: "02",
    title: "Build across the seam",
    body: "Most of the work I do lives between APIs, clients, and data. I care about auth, payload shapes, and the paths that break in production—not only the screen that looks finished.",
  },
  {
    step: "03",
    title: "Leave it usable",
    body: "I integrate third-party and AI APIs, keep Postman collections and backend modules in a state other developers can pick up, and tighten the workflow when it starts getting in the way.",
  },
];

export const socials = [
  { name: "Email", href: `mailto:${site.email}` },
  { name: "GitHub", href: site.github },
  { name: "LinkedIn", href: site.linkedin },
  { name: "Resume", href: site.resume },
];
