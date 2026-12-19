export const personalInfo = {
  name: "Muhammad Danial Arshad",
  title: "Full Stack Developer",
  tagline: "An enthusiastic programmer loving web development and many other technologies.",
  bio: `
  
    I am a web developer with a strong enthusiasm for learning new technologies and tools. I enjoy problem-solving and am comfortable working in both frontend and backend development. I call myself a good learner, adaptive to new technologies and methodologies as needed. 
    
    With five years of experience in Norway as a full-stack developer, I’ve worked extensively with PHP (using the Eloquent ORM) on the backend and Vue.js on the frontend. In this period, I also have around fifteen months of experience working with the Laravel framework, which has strengthened my understanding of modern web development.
    
    I call myself a good and quick enough learner, ready to expand my skills and stay current with emerging technologies. Whether working on frontend interfaces or backend logic, I would like to contribute to meaningful projects.`,

  email: "danialarshad231@gmail.com",
  location: "Oslo, Norway",
  avatarUrl: "/danial.jpg",
};

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/daniaaalarshad/", icon: "Github" },
  { name: "LinkedIn", url: "https://linkedin.com/in/muhammaddanialarshad/", icon: "Linkedin" },
];

export const skills = [
  // Frontend
  { name: "Vanilla javascript", icon: "Code2", category: "frontend" },
  { name: "Jquery", icon: "Code2", category: "frontend" },
  { name: "React", icon: "Code2", category: "frontend" },
  { name: "TypeScript", icon: "FileCode", category: "frontend" },
  { name: "Next.js", icon: "Globe", category: "frontend" },
  { name: "Tailwind CSS", icon: "Palette", category: "frontend" },
  { name: "Vue.js", icon: "Code2", category: "frontend" },
  { name: "HTML/CSS", icon: "Code2", category: "frontend" },
  // Backend
  { name: "PHP", icon: "Server", category: "backend" },
  { name: "Laravel", icon: "Server", category: "backend" },
  // { name: "Python", icon: "Server", category: "backend" },
  
  { name: "Node.js", icon: "Server", category: "backend" },
  // { name: "Python", icon: "FileCode", category: "backend" },
  { name: "MySql", icon: "Server", category: "backend" },
  { name: "PostgreSQL", icon: "Database", category: "backend" },
  // { name: "MongoDB", icon: "Database", category: "backend" },
  // { name: "GraphQL", icon: "Share2", category: "backend" },
  // Tools
  { name: "Git", icon: "GitBranch", category: "tools" },
  { name: "Bitbucket", icon: "GitBranch", category: "tools" },
  // { name: "Docker", icon: "Container", category: "tools" },
  // { name: "AWS", icon: "Cloud", category: "tools" },
  { name: "Figma", icon: "Figma", category: "tools" },
  { name: "VS Code", icon: "Code", category: "tools" },
];

export const projects = [
  {
    id: "1",
    slug: "drivenow",
    title: "DriveNow",
    description: "Rent a car in Lalamusa",
    longDescription: "Rent a car in Lalamusa",
    image: "/drivenow-home-hero.png",
    techStack: ["Laravel", "React 19 + Inertia", "TailwindCSS", "Vite + laravel-vite-plugin", "SQLite", "PHPUnit"],
    githubUrl: "https://github.com/daniaaalarshad/drive-now",
    // liveUrl: "https://example-store.com",
  },
  {
    id: "2",
    slug: "home-cleaner-finder",
    title: "Home Cleaner Finder",
    description: "Find a cleaner to clean your space",
    longDescription: "Find a cleaner to clean your space",
    image: "https://images.unsplash.com/photo-1721620780493-e905708eba0b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    techStack: ["Replit AI", "Next.js", "React", "TailwindCSS", "shadcn/ui + Radix UI", "TanStack React Query", "React Hook Form + Zod",
      "Lucide React", "Framer Motion", "Drizzle ORM", "drizzle-zod"
    ],
    githubUrl: "https://github.com/daniaaalarshad/Home-Cleaner-Finder",
    // liveUrl: "https://example-store.com",
  },
  {
    id: "3",
    slug: "xplore-food",
    title: "Xplore Food",
    description: "Explore the food places in your city",
    longDescription: "Explore the food places in your city",
    image: "/hero-food-bg.png",
    techStack: ["Next.js", "Express.js", "Tailwind CSS", "PostgreSQL with Drizzle ORM", "Node.js"],
    githubUrl: "https://github.com/daniaaalarshad/Xplore-Food",
    // liveUrl: "https://example-store.com",
  },
  {
    id: "4",
    slug: "freeutil",
    title: "FreeUtil",
    description: "Free online tools for files, images, units and more",
    longDescription: "A collection of free online tools that need no install: convert DOCX and images to PDF, extract audio from video, make QR codes, and convert units and currency.",
    image: "/freeutil-home.png",
    techStack: ["Next.js", "React 19", "Tailwind CSS", "Puppeteer + Mammoth", "pdf-lib", "PDF.js", "FFmpeg"],
    githubUrl: "https://github.com/daniaaalarshad/useful",
    liveUrl: "https://www.freeutil.online",
  },
  {
    id: "5",
    slug: "d-pos",
    title: "D-POS",
    description: "Point of sale and payment collection system",
    longDescription: "A point of sale system where each business gets its own workspace to manage products, categories and suppliers, record sales, and keep stock up to date.",
    image: "/d-pos-login.png",
    techStack: ["React 19", "Vite", "React Router", "Node.js", "Express.js", "PostgreSQL"],
    githubUrl: "https://github.com/daniaaalarshad/react-pos",
    liveUrl: "https://react-pos-l5f7.onrender.com/",
  },
];

// Experience timeline shown on the About page (newest first).
// TODO: add company names and exact dates.
export const experience = [
  {
    period: "Now",
    role: "Open to new opportunities",
    place: "Oslo, Norway",
    text: "Looking for a full-stack role where I can keep learning and contribute to meaningful products.",
  },
  {
    period: "~15 months",
    role: "Laravel Developer",
    place: "Norway",
    text: "Built features with the Laravel framework, strengthening my understanding of modern PHP and web architecture.",
  },
  {
    period: "5 years",
    role: "Full Stack Developer",
    place: "Norway",
    text: "Worked across the stack with PHP and the Eloquent ORM on the backend and Vue.js on the frontend.",
  },
];

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];
