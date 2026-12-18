export type StackItem = {
  name: string;
  color: string;
};

/**
 * Canonical origin of the deployed site. Override with NEXT_PUBLIC_SITE_URL
 * (e.g. when a custom domain is attached). Used by metadata, robots, sitemap
 * and JSON-LD so they always agree.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://folio-mei.vercel.app"
).replace(/\/+$/, "");

export const site = {
  name: "Daniel Kombou",
  /** Single headline used in the page title, hero, JSON-LD and social cards. */
  jobTitle: "Front-End Software Engineer",
  description:
    "Front-End Software Engineer in Yaoundé, Cameroon. I build fast, accessible web apps and ship tools for education across Africa.",
  email: "danielkombou7@gmail.com",
  github: "https://github.com/Danielkombou",
  socials: [
    { label: "GitHub", href: "https://github.com/Danielkombou" },
    { label: "LinkedIn", href: "https://linkedin.com/in/kombou-daniel-b394b92a5" },
    { label: "X", href: "https://x.com/DanielKomb87182" },
  ],
};

export const hero = {
  cta: "Let's talk",
};

export type ProjectStorySection = {
  title: string;
  paragraphs: string[];
};

export type ProjectStory = {
  heading: string;
  sections: ProjectStorySection[];
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  /** Public demo. Leave undefined when there is none; no button is rendered. */
  liveUrl?: string;
  /** Public repository. Leave undefined for private repos; no button is rendered. */
  githubUrl?: string;
  /** Screenshot under /public. Omit to show a typographic tile instead. */
  image?: string;
  tags?: string[];
  features?: string[];
  /** Optional first-person case study, rendered on the project page. */
  story?: ProjectStory;
};

export const projects = {
  description:
    "I build tools that solve problems I run into as an engineer — each one a chance to ship, learn, and improve.",
  items: [
    {
      slug: "unpack",
      title: "Unpack",
      description:
        "A platform that helps students discover and claim GitHub Student Developer Pack benefits, with GitHub sign-in.",
      longDescription:
        "Unpack helps students discover, filter and keep track of the developer benefits that come with their student status. Students sign in with GitHub, see the offers they are eligible for by category, and mark offers as claimed so nothing gets missed or forgotten.",
      liveUrl: "https://student-pack-beta.vercel.app/",
      githubUrl: "https://github.com/Danielkombou/student-pack",
      image: "/projects/unpack.webp",
      tags: ["Next.js", "TypeScript", "Tailwind", "Auth.js"],
      features: [
        "GitHub-only sign-in through Auth.js",
        "Offers organised by category, with filters for claimed and not claimed",
        "Claim tracking so students can see which benefits they have already used",
      ],
    },
    {
      slug: "veni",
      title: "Veni",
      description:
        "Privacy-first bulk certificate generator: upload a template and a names list, export every PDF in your browser.",
      longDescription:
        "Veni helps educators, event organizers and institutions generate hundreds of personalized, print-ready certificates in seconds. Upload a template (PNG, JPG or PDF) and a recipient list (CSV, TXT or DOCX), position and format the name, preview the exact result, then export the whole batch as a ZIP. Everything runs in the browser, so attendee names and templates are never uploaded to a server.",
      liveUrl: "https://veni-swart.vercel.app/",
      githubUrl: "https://github.com/Danielkombou/veni",
      image: "/projects/veni.webp",
      tags: ["Next.js", "TypeScript", "Tailwind", "jsPDF"],
      features: [
        "Bulk generation from PNG, JPG or PDF templates, with names from CSV, TXT or DOCX",
        "Live preview that matches the exported PDF, with position, size and colour controls",
        "100% client-side: PDF export and ZIP packaging happen in the browser",
      ],
      story: {
        heading: "From CertiGen to Veni",
        sections: [
          {
            title: "It started with a real problem",
            paragraphs: [
              "Putting names on certificates by hand is a slow, fiddly job. One template, a long list of people, and too much copying into the same layout again and again. I wanted a tool that could take a template and a names file and turn them into a batch of print-ready PDFs — quickly, without sending anyone's details to a server.",
            ],
          },
          {
            title: "I shipped an ASAP MVP called CertiGen",
            paragraphs: [
              "So I built something small, in React, and I shipped it as soon as it could do the job. On 2 August 2026 I started a Vite, React 19 and TypeScript project, named it CertiGen, and gave it a five-step flow: upload a template, upload a names file, position and format the text, preview the result, then generate and download the batch.",
              'The first version was deliberately thin. The homepage already said "Generate Certificates in Seconds." I even simplified the data model early on, cutting it down to names only, then added what the flow actually needed — jsPDF and JSZip, and later PDF templates. Name lists from Word documents came in too. It ran in the browser. The theme was purple. By 16 August I had a version I considered ready to publish.',
            ],
          },
          {
            title: "Then I redesigned it in Next.js, and renamed it Veni",
            paragraphs: [
              "In October 2026 I took the next step. The Vite app was ported to Next.js 16 and rebranded. CertiGen became Veni. The rule for that rewrite was simple and strict: the new app had to behave exactly like the React one. Same steps, same file types, same name formatting, same PDF output. The only deliberate exceptions were the name and the design system — including a new green theme.",
              "The promise on the landing page did not change. You still upload a template, upload a names file, position and format, preview and generate, then download the batch. Templates can be PNG, JPG or PDF. Names can come from CSV, TXT or DOCX. Everything still happens in your browser, so attendee names and templates are never uploaded to a server. You can try it at veni-swart.vercel.app.",
            ],
          },
          {
            title: "What I learned",
            paragraphs: [
              'Ship the smallest thing that removes the pain, then earn a redesign. CertiGen existed to get names onto certificates, not to look like a finished platform. When it was time to move to Next.js, treating the React app as the spec kept me honest. I was not allowed to "improve" the behaviour until parity was proven.',
              'I also learned that a rebrand is easier when the product promise stays still. The five-step flow and the "generate in seconds" line survived; only the name, the theme and the framework moved.',
              "And I learned to keep important rules in one place. Veni now has a shared free-tier limit: the Free Pilot plan can generate one certificate, and it still cannot download. That decision lives in the code, so the product and the docs cannot drift apart.",
            ],
          },
          {
            title: "Where I am taking it",
            paragraphs: [
              "I want Veni to stay useful for the people who already generate certificates in the browser, and to grow into something organisations can actually run. What is coming, from the plan on the repo: sign-up and onboarding, a dashboard, plan selection, and payment through Fapshi for Monthly and Yearly plans, with prices in FCFA. Further out, the same plan points to server-side batch generation, reusable templates, and a history of past batches.",
              "I am not rushing those pieces live until they are ready. The generator you can use today still runs entirely on your machine, and that privacy-first core is staying.",
            ],
          },
        ],
      },
    },
    {
      slug: "readit",
      title: "ReadIt",
      description:
        "Paste long text and listen instantly — a lightweight text-to-speech reader built for focus and speed.",
      longDescription:
        "ReadIt is a simple text-to-speech web app for people who struggle through long posts online. Paste or type text, hit play, and listen at your own pace. It ships with a clean, accessible interface and is designed to grow into summarization and a browser extension for reading any page out loud.",
      liveUrl: "https://read-it-ecru.vercel.app/",
      githubUrl: "https://github.com/Danielkombou/ReadIt",
      image: "/projects/readit.png",
      tags: ["React", "TypeScript", "Vite", "TTS"],
      features: [
        "Paste or enter text and listen with instant playback",
        "Minimal UI focused on accessibility and ease of use",
        "Built to evolve toward summarization and a browser extension",
      ],
    },
    {
      slug: "orbit",
      title: "Orbit",
      description:
        "An autonomous AI student assistant that turns scattered academic information into actionable plans. In progress.",
      longDescription:
        "Orbit is an autonomous AI student assistant that turns scattered academic information into actionable plans. It is a work in progress: a Next.js dashboard and Node.js API gateway on top of a Python agent that can use several LLM providers.",
      githubUrl: "https://github.com/Danielkombou/orbit",
      tags: ["TypeScript", "Python", "AI"],
      features: [
        "Next.js dashboard with a Node.js API gateway",
        "Python agent that works in a think, act, observe loop",
        "Pluggable LLM clients (OpenAI, Anthropic, Gemini)",
      ],
    },
    {
      slug: "attendx",
      title: "AttendX",
      description: "Smart attendance tracking for modern teams and organizations.",
      longDescription: "AttendX is a smart attendance tracking platform designed for modern teams and organizations. It simplifies checking in, tracking hours, and managing presence without burying teams in complicated setup.",
      liveUrl: "https://attend-tichub.vercel.app/",
      githubUrl: "https://github.com/Danielkombou/qr-attendance-system",
      image: "/projects/attendx.webp",
      tags: ["Next.js", "TypeScript", "Tailwind"],
      features: [
        "Real-time presence tracking and hour logs",
        "Clean, intuitive UI designed for fast adoption",
        "Optimized load times and responsive mobile experience"
      ],
    },
    {
      slug: "jarvis",
      title: "JARVIS",
      description:
        "Terminal cybersecurity assistant for network scanning, vulnerability assessment, and ethical security testing on Ubuntu.",
      longDescription: "JARVIS is a terminal cybersecurity assistant built in Python on Ubuntu. It provides structured network scanning, vulnerability assessment, and reporting to assist with ethical security testing.",
      image: "/projects/jarvis.webp",
      tags: ["Python", "Nmap", "Security"],
      features: [
        "Automated network discovery and Nmap integration",
        "Vulnerability assessment and structured report generation",
        "Modular command-line architecture for custom security extensions"
      ],
    },
    {
      slug: "ecocleaners",
      title: "EcoCleaners",
      description:
        "B2B waste exchange platform that turns scrap into revenue by connecting traders with specialized recyclers.",
      longDescription: "EcoCleaners is a B2B waste exchange marketplace designed to convert industrial or domestic scrap into economic revenue by connecting waste generators with specialized recyclers.",
      image: "/projects/ecocleaners.webp",
      tags: ["Next.js", "Marketplace", "GreenTech"],
      features: [
        "B2B marketplace connecting waste traders and recyclers",
        "GreenTech focus promoting sustainable scrap management",
        "Responsive, modern Next.js frontend architecture"
      ],
    },
    {
      slug: "dino-run",
      title: "Dino Run",
      description: "Chrome-dino inspired endless runner built with Python and Pygame.",
      longDescription: "A Python recreation of the classic Chrome Dino endless runner game, built with Pygame to explore game loops, collision detection, and sprite rendering.",
      tags: ["Python", "Pygame"],
      features: [
        "Smooth arcade game loop and gravity mechanics",
        "Custom obstacle generation and collision detection",
        "Built using Python and Pygame"
      ],
    },
  ] satisfies Project[],
};

export const stack = {
  description:
    "Tools and languages I reach for day to day — from UI to APIs and deployment.",
  items: [
    { name: "HTML5", color: "#E34F26" },
    { name: "CSS3", color: "#1572B6" },
    { name: "JavaScript", color: "#F7DF1E" },
    { name: "TypeScript", color: "#3178C6" },
    { name: "React", color: "#61DAFB" },
    { name: "Next.js", color: "#000000" },
    { name: "Tailwind CSS", color: "#06B6D4" },
    { name: "Bootstrap", color: "#7952B3" },
    { name: "MongoDB", color: "#47A248" },
    { name: "PostgreSQL", color: "#4169E1" },
    { name: "Neon", color: "#00E699" },
    { name: "Node.js", color: "#339933" },
    { name: "Express.js", color: "#000000" },
    { name: "REST APIs", color: "#FF6B35" },
    { name: "BetterAuth", color: "#7C3AED" },
    { name: "Flutter", color: "#02569B" },
    { name: "Python", color: "#3776AB" },
    { name: "Java", color: "#ED8B00" },
    { name: "SQL", color: "#336791" },
    { name: "Git", color: "#F05032" },
    { name: "GitHub", color: "#181717" },
    { name: "VS Code", color: "#007ACC" },
    { name: "Cursor AI", color: "#000000" },
    { name: "OpenCode", color: "#10B981" },
    { name: "Grok Bot", color: "#000000" },
    { name: "Figma", color: "#F24E1E" },
    { name: "Vercel", color: "#000000" },
    { name: "Netlify", color: "#00C7B7" },
    { name: "Railway", color: "#0B0D0E" },
    { name: "Render", color: "#46E3B7" },
    { name: "Postman", color: "#FF6C37" },
    { name: "Zustand", color: "#443E38" },
    { name: "React Query", color: "#FF4154" },
    { name: "Context API", color: "#61DAFB" },
    { name: "Axios", color: "#5A29E4" },
    { name: "Framer Motion", color: "#0055FF" },
    { name: "Lucide", color: "#F56565" },
  ] satisfies StackItem[],
};

export type Writing = {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
};

export const writings = {
  description:
    "Notes on engineering, mentoring, and the small moments where things finally click.",
  items: [
    {
      slug: "why-i-built-unpack",
      title: "Why I built Unpack",
      date: "2026-12-16",
      readTime: "2 min read",
      excerpt:
        "The GitHub Student Developer Pack offers overwhelmed me, and I didn't know which to try. Realizing other students likely feel the same is part of why I built Unpack.",
      content: [
        "When I looked at the GitHub Student Developer Pack, the offers felt overwhelming. There were so many of them, and I didn't know which ones to try.",
        "Reflecting on that, I realized other students likely face the same overwhelm. If I couldn't tell which offers to try, many others probably couldn't either.",
        "That realization is part of why I built Unpack. It helps students discover and claim GitHub Student Developer Pack benefits, with GitHub sign-in.",
        "Unpack helps students discover, filter and keep track of the developer benefits that come with their student status. Students sign in with GitHub and see the offers they are eligible for, so the benefits feel less overwhelming and easier to make use of.",
      ],
    },
    {
      slug: "why-i-built-readit",
      title: "Why I built ReadIt",
      date: "2026-08-21",
      readTime: "4 min read",
      excerpt:
        "Long posts online were slowing me down — so I built a tool that reads them out loud, with summarization still ahead.",
      content: [
        "I love learning online, but long articles and dense posts often wear me down. My eyes jump, my focus slips, and I abandon pieces I actually want to finish.",
        "ReadIt started as a personal fix: paste the text, press play, and listen. Text-to-speech turned reading into something I could keep up with — on a walk, between tasks, or when staring at a wall of paragraphs felt impossible.",
        "I kept the first version deliberately small. React, TypeScript, and Vite. A clean surface. Instant playback. No clutter. Accessibility and clarity mattered more than features on day one.",
        "Summarization is next — a way to skim the spine of a piece before deciding to listen deeper. Longer term I want a browser extension so any page can speak without copy-paste.",
        "Building ReadIt reminded me why I ship tools: when the friction is mine, the product stays honest. If it helps me finish more of what I start reading, it is already doing its job.",
      ],
    },
    {
      slug: "cybersecurity-passion-to-jarvis",
      title: "From curiosity to JARVIS",
      date: "2026-08-12",
      readTime: "6 min read",
      excerpt:
        "How a growing passion for cybersecurity turned into building JARVIS — a terminal assistant for ethical security work.",
      content: [
        "Cybersecurity did not start for me as a job title. It started as curiosity — the itch to understand how systems fail, and how to defend them before someone else finds the crack.",
        "I spent nights reading about networks, permissions, and the quiet discipline behind ethical testing. The more I learned, the clearer it became: tools matter, but judgment matters more. Authorized scope, clear logs, and respect for systems are not optional.",
        "That passion became JARVIS — a terminal cybersecurity assistant I built in Python on Ubuntu. Inspired by the idea of a calm operator beside you, JARVIS grew into network scanning, vulnerability assessment, reporting, and a modular core I could keep extending.",
        "Building it forced me to connect theory with practice: Nmap for discovery, careful privilege handling, structured reports, and an interface that stays readable under pressure. Every module was a lesson in responsibility as much as capability.",
        "JARVIS is still evolving, and so am I. Cybersecurity remains one of the paths where learning never really ends — and that is exactly why I keep building.",
      ],
    },
    {
      slug: "building-attendx-from-scratch",
      title: "Building AttendX from scratch",
      date: "2026-05-29",
      readTime: "5 min read",
      excerpt:
        "What I learned shipping an attendance product end to end — auth, data model, and the UI details that matter.",
      content: [
        "AttendX started as a simple question: why is attendance still messy for so many teams?",
        "I wanted something fast to set up, clear to use, and useful the moment people clock in. That meant focusing on presence, hours, and insights without burying teams in setup.",
        "The hardest part was not the feature list. It was keeping the product calm. Every screen had to answer one job: who is here, for how long, and what does that mean today.",
        "Shipping the first usable version taught me to cut scope early, ship auth carefully, and treat empty states as part of the product — not an afterthought.",
      ],
    },
    {
      slug: "mentoring-the-next-generation",
      title: "Mentoring the next generation of engineers",
      date: "2026-03-15",
      readTime: "4 min read",
      excerpt:
        "Lessons from facilitating at Tic Foundation and helping interns turn confusion into momentum.",
      content: [
        "Mentoring changed how I write code. When you explain a bug to someone else, you find the assumptions you never questioned.",
        "At Tic Foundation I spend time with interns who are hungry to build. The best sessions are not lectures. They are shared debugging, small demos, and honest feedback.",
        "I try to teach three habits: read the error, shrink the problem, and ship something small every day.",
        "Watching a team go from stuck to shipping is still one of the best parts of this work.",
      ],
    },
    {
      slug: "read-your-error-messages",
      title: "Read Your Error Messages",
      date: "2026-01-21",
      readTime: "3 min read",
      excerpt:
        "Most bugs get quieter when you stop guessing and start reading what the runtime already told you.",
      content: [
        "When something breaks, the fastest fix is usually already on the screen.",
        "Error messages look scary at first. Stack traces feel noisy. But buried in that noise is often the exact file, line, and reason.",
        "I used to jump straight into rewriting code. Now I pause, read the message twice, and only then open the editor.",
        "That one habit has saved me hours — and it is the first thing I teach anyone I mentor.",
      ],
    },
  ] satisfies Writing[],
};

export function getWriting(slug: string) {
  return writings.items.find((w) => w.slug === slug);
}

export function getProject(slug: string) {
  return projects.items.find((p) => p.slug === slug);
}

/** Format ISO date strings for display (e.g. 2026-08-12 → 12 Aug 2026). */
export function formatDate(iso: string) {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export const resumeData = {
  summary:
    "Versatile Frontend Developer with a strong foundation in HTML, CSS, JavaScript, and modern frameworks like React.js and Next.js. Proven ability to harness state management libraries, including React Query and Zustand, to enhance application performance. Passionate about creating engaging user experiences through UI/UX best practices and responsive design. Adept at collaborating with cross-functional teams to deliver high-quality web applications on schedule. Committed to leveraging cybersecurity awareness in development processes to mitigate vulnerabilities. Experienced mentor, dedicated to fostering the growth of aspiring developers by sharing knowledge in modern web technologies and project workflows.",
  experience: [
    {
      role: "Front-end Developer Intern / Internship Program Manager",
      company: "Tic Foundation",
      location: "Cameroon, Yaoundé",
      period: "Nov 2023 - Present",
      highlights: [
        "Contributed to various client and in-house projects, implementing scalable and responsive frontend solutions that enhanced user engagement and satisfaction.",
        "Promoted to Internship Program Manager for exceptional technical skills, leading the training of over 30 interns across multiple cohorts.",
        "Contributed to a project that improved frontend performance metrics by 25%, enhancing user interaction and load times.",
      ],
    },
  ],
  education: [
    {
      degree: "GCE A Level Certificate in Science",
      institution: "GBHS Melong",
      location: "Cameroon, Littoral",
      period: "Sep 2021 - May 2023",
    },
    {
      degree: "GCE O Level Certificate in Science",
      institution: "GBHS Melong",
      location: "Cameroon, Littoral Region",
      period: "Sep 2016 - May 2021",
    },
  ],
  skills: {
    soft: ["Team Collaboration", "Leadership", "Adaptability", "Accountability", "Mentoring & Training"],
    languages: ["English", "French", "Latin"],
    technical: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React.js",
      "Next.js",
      "Zustand (State Management)",
      "Tailwind CSS",
      "Responsive Web Design",
      "UI/UX Implementation",
      "API Integration (REST)",
      "Git & GitHub",
    ],
    tools: ["VS Code", "Chrome DevTools", "Figma"],
  },
};
