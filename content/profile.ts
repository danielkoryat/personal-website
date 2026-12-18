/**
 * Site content. Kept short on purpose: the résumé carries the full detail.
 * Wording follows the verified career record; record codes in comments.
 */

/** Hero numbers. Each is a verified fact, not an estimate. */
export const heroStats = [
  { value: "10", label: "Services hardened for tenant isolation" }, // F1
  { value: "1,800+", label: "Tests on the CI gate I set up" }, // G1, written by the team on my harness
  { value: "18", label: "API contracts written for web & mobile" }, // D9
];

export type FocusArea = { icon: "ai" | "backend" | "cloud"; title: string; text: string; tags: string[] };

export const focusAreas: FocusArea[] = [
  {
    icon: "ai",
    title: "AI & Retrieval",
    text: "RAG pipelines, hybrid search and LLM integration that ground every answer in the organization's own content.",
    tags: ["LangChain", "Pinecone", "Atlas Search", "Bedrock"],
  },
  {
    icon: "backend",
    title: "Real-time Backend",
    text: "Async Python services, WebSocket APIs and Kafka and Redis messaging behind live voice and text conversations.",
    tags: ["Python", "FastAPI", "Kafka", "Redis"],
  },
  {
    icon: "cloud",
    title: "Cloud & Security",
    text: "AWS infrastructure in Terraform, sign-in with MFA, and multi-tenant isolation that is tested, not assumed.",
    tags: ["AWS", "Terraform", "Cognito", "Lambda"],
  },
];

export type FlowStep = { label: string; detail?: string; parallel?: { label: string; detail: string }[] };

export type WorkItem = {
  title: string;
  text: string;
  result: string;
  tags: string[];
  /** Optional mini architecture strip, shown on the featured card. */
  flow?: FlowStep[];
};

export const featuredWork: WorkItem = {
  // A1
  title: "Hybrid search for RAG",
  text: "Vector search found passages on the right topic but missed questions about exact names and titles. I added a keyword channel on MongoDB Atlas Search beside Pinecone vector search, with its own share of the prompt, after testing rank fusion and dropping it.",
  result: "In production since August 2026",
  tags: ["Python", "LangChain", "Pinecone", "MongoDB Atlas Search", "Terraform"],
  flow: [
    { label: "Question" },
    {
      label: "Search",
      parallel: [
        { label: "Vector", detail: "Pinecone" },
        { label: "Keyword", detail: "Atlas Search" },
      ],
    },
    { label: "Prompt context", detail: "Separate budgets" },
    { label: "LLM answer" },
  ],
};

export const work: WorkItem[] = [
  {
    // B1, B2
    title: "Self-hosted LLM integration",
    text: "Built the backend side of the JSON input format for the platform's self-hosted LLM, agreed with the model team, and a safety check that runs alongside the streamed answer and holds output until its verdict.",
    result: "Input of the default production model",
    tags: ["Python", "asyncio", "Redis"],
  },
  {
    // E1
    title: "One sign-in, many environments",
    text: "Designed and built the AWS sign-in and routing layer in Terraform: Cognito login and MFA in Python Lambdas behind CloudFront and WAF, and a DynamoDB map that routes each organization.",
    result: "Serving multiple production environments",
    tags: ["Terraform", "Lambda", "Cognito", "DynamoDB"],
  },
  {
    // D3, D7
    title: "Real-time sessions & billing",
    text: "Redis and Kafka keep each user to one active session across all service replicas, and an idempotent Kafka consumer charges each usage event once, even when it is delivered twice.",
    result: "In production (billing co-delivered)",
    tags: ["Kafka", "Redis", "WebSocket", "MongoDB"],
  },
];

export const experience = {
  role: "Software Engineer",
  company: "1 2 3 Completed",
  period: "Feb 2024 – Present",
  context: "Client project · multi-tenant conversational AI platform",
  description:
    "Backend work on a platform where people talk to LLM agents by voice and text, built from Python microservices on AWS. I work across retrieval and LLM integration, real-time messaging, sign-in and tenant isolation, Terraform infrastructure and the team's test setup.",
};

export type Credential = {
  kind: "Certificate" | "Course";
  name: string;
  issuer: string;
  date: string;
  note?: string;
  icon: "cap" | "award" | "cloud";
};

/** Wording matches the résumé. The AWS item is a training course, not a certification exam. */
export const credentials: Credential[] = [
  {
    kind: "Certificate",
    name: "CS50x: Introduction to Computer Science",
    issuer: "Harvard University",
    date: "2024",
    icon: "award",
  },
  {
    kind: "Course",
    name: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    date: "Training course",
    icon: "cloud",
  },
  {
    kind: "Certificate",
    name: "Software Development Bootcamp",
    issuer: "Sela College",
    date: "2023 – 2024",
    note: "Certificate of Excellence",
    icon: "cap",
  },
];

export type SkillGroup = {
  icon: "code" | "ai" | "database" | "cloud" | "activity" | "globe";
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    icon: "code",
    title: "Backend",
    items: ["Python", "FastAPI", "asyncio", "Pydantic", "REST & WebSocket APIs", "Microservices"],
  },
  {
    icon: "ai",
    title: "AI & Retrieval",
    items: ["RAG", "Hybrid search", "LangChain", "Pinecone", "Amazon Bedrock", "Anthropic & OpenAI APIs", "Docling"],
  },
  { icon: "database", title: "Data & Messaging", items: ["MongoDB", "Redis", "Kafka", "DynamoDB"] },
  {
    icon: "cloud",
    title: "Cloud & DevOps",
    items: ["AWS Lambda", "API Gateway", "Cognito", "CloudFront & WAF", "S3", "Terraform", "Docker", "GitLab CI"],
  },
  {
    icon: "activity",
    title: "Observability & Testing",
    items: ["OpenTelemetry", "Arize Phoenix", "CloudWatch", "pytest", "Playwright"],
  },
  { icon: "globe", title: "Frontend & Languages", items: ["React", "TypeScript", "Hebrew (native)", "English (fluent)"] },
];

export type Project = {
  name: string;
  tagline: string;
  text: string;
  /** Optional short points shown under the text. */
  highlights?: string[];
  /** Path without extension; .webp and .jpg versions exist. */
  image: string;
  imageAlt: string;
  tags: string[];
  live: string;
  code: string;
};

export const projects: Project[] = [
  {
    name: "Retold",
    tagline: "An AI toolkit for books",
    text: "Fixes the OCR errors of scanned books, translates whole books into Hebrew and turns them into audiobooks, with clean EPUB export for Kindle. Built for Hebrew and English. Formerly pdf2epub.",
    highlights: [
      "OCR correction, translation and Hebrew modernization through free LLM providers in fallback order. Each paragraph is checked before it is kept.",
      "Audiobooks as M4B files with chapter marks, read by Gemini's or open-source voices.",
      "Users add their own free API key, stored encrypted. When a free tier's limit runs out, the book pauses and continues when the limit resets.",
    ],
    image: "/images/project-pdf2epub",
    imageAlt: "Retold home page: a scanned Hebrew page turning into an e-reader page, with sign-in and guest options",
    tags: ["Python", "FastAPI", "LLM APIs", "Docling", "Tesseract", "Docker"],
    live: "https://pdf2epub.danielkoryat.com/",
    code: "https://github.com/danielkoryat/pdf2epub",
  },
  {
    name: "Hakladaivrit",
    tagline: "Free Hebrew touch-typing trainer",
    text: "Graded lessons, adaptive practice that targets each user's weak keys, a typing test and a leaderboard. Runs on Cloudflare Workers and D1 with no framework.",
    image: "/images/project-hakladaivrit",
    imageAlt: "Hakladaivrit home page with an on-screen Hebrew keyboard",
    tags: ["JavaScript", "Cloudflare Workers", "D1"],
    live: "https://hakladaivrit.com/",
    code: "https://github.com/danielkoryat/hakladaivrit",
  },
];
