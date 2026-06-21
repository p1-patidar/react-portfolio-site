export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  summary: string;
  color: string; // Tailwind bg or hex
  textColor: string;
  logoText: string;
  details: {
    overview: string;
    challenge: string;
    solution: string;
    interfaceMechanics: string[];
    metrics?: string[];
  };
}

export interface PlaygroundToy {
  id: string;
  name: string;
  subtitle: string;
  description: string;
}

export interface Essay {
  id: string;
  title: string;
  published: string;
  readingTime: string;
  summary: string;
  content: string;
}

export interface AuditPoint {
  id: string;
  section: string;
  issue: string;
  severity: "low" | "medium" | "high";
  recommendation: string;
  redesignImprovement: string;
}
