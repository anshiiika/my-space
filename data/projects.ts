export type Project = {
  title: string;
  stack: string[];
  details: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    title: "ElectionV4 Web – Election Coverage Platform",
    stack: ["Next.js", "Node.js", "SEO", "Schema Validation"],
    details: [
      "Led migration of the News18 election platform from legacy systems to Next.js, improving Core Web Vitals, SEO rankings, and load times under high-volume election-day traffic; shipped a config-driven redesign across 10+ page types.",
      "Owned both frontend and backend for real-time candidate live-status tracking: built a custom Node.js API with schema validation serving a dynamic news widget.",
      "Built a Screenshot & Share feature that reached 9K+ users in a single day",
    ],
  },
  {
    title: "ElectionV4 CMS – Election Data Management System",
    stack: ["React.js", "Node.js", "Excel/GSheets Automation"],
    details: [
      "Designed and built an election CMS with role-based access control (RBAC) and dynamic module generation, so new election cycles launch without schema changes.",
      "Built Excel and Google Sheets import pipelines for parties, candidates, and constituencies 2k/3k records per cycle, replacing manual data entry and cutting update time.",
    ],
  },
  {
    title: "Redis Enterprise to Self-Hosted Redis Migration (Staging)",
    stack: ["Docker", "Kubernetes", "Node.js", "Jenkins"],
    details: [
      "Led the staging migration from Redis Enterprise to self-hosted Redis, containerized with Docker/Kubernetes (Minikube) with RDB/AOF persistence, ACLs, and resource limits.",
      "Built a Node.js GCS backup-restore script and Express GET/SET API routes; automated deployment through Kubernetes manifests and a Jenkins pipeline reducing licensing cost by 20%.",
    ],
  },
  {
    title: "One18 – News Consumption Platform",
    stack: ["React.js", "TypeScript", "PWA", "Google Analytics"],
    details: [
      "Implemented PWA capabilities and Google Analytics event tracking across key user flows; built interactive Stories in TypeScript with swipe/keyboard navigation, long-press pause, and location-based circles.",
    ],
  },
];
