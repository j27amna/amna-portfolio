const origin =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const site = {
  name: "Amna Jehanzeb",
  url: origin.replace(/\/$/, ""),
  email: "amnajehanzeb.tech@gmail.com",
  github: "https://github.com/j27amna",
  linkedin: "https://linkedin.com/in/j27amna",
  /** [ADD] résumé PDF path or URL, e.g. "/amna-jehanzeb-resume.pdf" */
  resumeUrl: null as string | null,
  /** [ADD] flags are shown by default; set SHOW_ADD_FLAGS=false to hide them */
  showAddFlags: process.env.SHOW_ADD_FLAGS !== "false",
  jobTitle: "Artificial Intelligence Student",
  alumniOf: "UIT University",
  description:
    "Amna Jehanzeb is an undergraduate AI student at DHA Suffa University, Alibaba Cloud AI Hackathon national finalist, and builder with 3+ years of coding experience across Python, TypeScript, and Next.js.",
  keywords:
    "Artificial Intelligence, Machine Learning, Python, Java, TypeScript, JavaScript, Next.js, React, Tailwind CSS, Data Structures & Algorithms, Object-Oriented Programming, Git, GitHub, Generative AI, Agentic AI",
} as const;


