const appName = "Duolingo";

export const site = {
  name: "Bayron Cruz",
  tagline: "CIS student at BMCC (CUNY). I build apps that help students keep more of their money.",
  seeking: "Looking for summer 2027 internships in finance and tech.",
  email: "et.tu.bayron@gmail.com",
  github: "https://github.com/ettubayron-prog",
  repoUrl: "https://github.com/ettubayron-prog/money-coach-app",
  linkedin: "https://www.linkedin.com/in/bayron-cruz-620a2a427/",
  resume: "/Bayron_Cruz_Resume.pdf",
  photo: "/photo.jpg",
  face: "/photo-face.webp",
  appName,
  perksUrl: "https://alreadyyours.vercel.app",
  perksRepo: "https://github.com/ettubayron-prog/cuny-perks",
  // MP4 path (put the file in public/) or Loom share link. Empty hides the video.
  demoVideo: "https://raw.githubusercontent.com/ettubayron-prog/money-coach-app/main/docs/demo.mp4",
  demoFallback: "/money-coach-demo.mp4",
  demoPoster: "https://raw.githubusercontent.com/ettubayron-prog/money-coach-app/main/docs/screenshots/home.png",
  demoPosterFallback: "/shots/home.webp",
  // Order matters: the first number sets the frame for the rest.
  stats: [
    { value: "$5,000", label: "Ryan T. Herich scholarship (Bold.org)" },
    { value: "3.81", label: "GPA, BMCC" },
    { value: "2", label: "apps live", href: "#projects" },
  ],
  // Last line before the contact button. People remember how a page ends.
  closing: "If you need someone who checks the numbers twice, email me.",
  // A line from someone who has seen me work, used only with their OK. Empty hides it.
  testimonial: {
    quote: "I will never forget your breakdown of the Electoral College… [Your] feedback will forever change the way that I teach.",
    name: "Ms. Urena",
    role: "AP U.S. Government and Civics teacher, AOIT High School",
  },
  about: [
    `I'm a first-year student at BMCC (CUNY) in New York. I taught myself English and have kept a ${appName} streak of more than 900 days. When something matters to me, I don't stop.`,
    "My high school was called the Academy of Innovative Technology, but it never gave me a technology class, so I learned to build on my own.",
    "In my free time I read history. I want to work where finance and technology meet.",
  ],
};
