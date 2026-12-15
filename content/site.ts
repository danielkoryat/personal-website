/**
 * Facts about Daniel used across the site. Professional claims trace to the
 * verified career record (career workspace, experience/CAREER_RECORD.md) and
 * use its public wording. Do not add metrics, titles or employers that are
 * not in that record.
 */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://danielkoryat.com").replace(/\/$/, ""),
  name: "Daniel Koryat",
  role: "Backend Engineer · AI Systems",
  title: "Daniel Koryat · Backend Engineer, AI Systems",
  description:
    "Backend engineer building production AI systems in Python on AWS: RAG and hybrid search, LLM integration, real-time services and Terraform infrastructure.",
  intro:
    "I build and run the Python services behind a real-time conversational AI platform on AWS, where people talk to LLM agents by voice and text. Most of my work sits between the user's question and the answer: retrieval, LLM integration, real-time messaging, cloud infrastructure and tests.",
  email: "dan.koryat@gmail.com",
  linkedin: "https://www.linkedin.com/in/daniel-koryat",
  github: "https://github.com/danielkoryat",
  resumePdf: "/Daniel_Koryat_Resume.pdf",
  resumeDocx: "/Daniel_Koryat_Resume.docx",
} as const;

export const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#certificates", label: "Certificates" },
  { href: "/#contact", label: "Contact" },
] as const;
