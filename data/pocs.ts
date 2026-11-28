/**
 * ADD A POC: copy one object below, paste it at the top of the array, edit, save.
 * Nothing else to touch. The POC Lab section filters, sorts and renders it for you.
 *
 *  - status: "idea" | "prototype" | "validated" | "shipped"
 *  - date:   optional ISO string (YYYY-MM-DD), newest dated item shows first
 *  - demo:   optional URL. If it allows embedding it opens in a live preview.
 *  - image:  optional path in /public (e.g. "/pocs/redis.png")
 */
export type PocStatus = "idea" | "prototype" | "validated" | "shipped";

export type Poc = {
  slug: string;
  title: string;
  summary: string;
  status: PocStatus;
  date?: string;
  tags: string[];
  stack: string[];
  hypothesis: string;
  learnings: string;
  repo?: string;
  demo?: string;
  image?: string;
};

export const pocs: Poc[] = [
  {
    slug: "retrieval-augmented-election-assistant",
    title: "Retrieval-Augmented Election Assistant",
    summary:
      "A conversational election-data app with grounded Q&A, AI-generated quizzes, and a filtered results dashboard.",
    status: "prototype",
    tags: ["ai", "rag", "elections", "backend", "data"],
    stack: ["Python", "FastAPI", "Llama", "Groq", "Vercel", "Render"],
    hypothesis:
      "Can people explore structured election results in natural language while keeping answers grounded in verified records?",
    learnings:
      "The chat and quiz features can reuse one context-building and retrieval flow: the model sees only relevant election records. The frontend and backend are deployed; the election-site iframe integration is still local.",
  },
  {
    slug: "datadog-seat-optimization",
    title: "Datadog Seat Optimization Automation",
    summary:
      "Backend automation that aligns Datadog Incident Response seats with team on-call rotations.",
    status: "prototype",
    tags: ["backend", "automation", "datadog", "incident-response", "excel"],
    stack: ["Node.js", "Datadog APIs", "Excel"],
    hypothesis:
      "Can schedule-aware seat assignment keep Incident Response access aligned with active on-call responders?",
    learnings:
      "Automated responder discovery and seat assignment reduce manual intervention. Configurable rotations, dry-run validation, and seat-limit checks help prevent over-allocation.",
  },
];
