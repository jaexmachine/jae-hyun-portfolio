export type PortfolioProject = {
  index: string;
  slug: string;
  title: string;
  titleLines: [string, string];
  label: string;
  state: string;
  description: string;
  stack: string[];
  accent: "mint" | "blue" | "peach";
  anchor: string;
  role: string;
  period: string;
  overview: string;
  approach: string;
  currentState: string;
  visualLabel: string;
  visualCode: string;
};

export const projects: PortfolioProject[] = [
  {
    index: "01",
    slug: "coastal-subsidence",
    title: "Predictive Coastal Subsidence Heatmap Modeling",
    titleLines: ["Predictive Coastal", "Subsidence Heatmap"],
    label: "LEAD RESEARCH · GEOAI",
    state: "IN PROGRESS",
    description: "A machine-learning project mapping land subsidence across CAMANAVA and exploring how it may change over time.",
    stack: ["ConvLSTM", "Random Forest", "SHAP / XAI", "GeoPandas", "FastAPI", "Mapbox GL JS"],
    accent: "mint",
    anchor: "research",
    role: "Lead researcher",
    period: "OCT 2026 — PRESENT",
    overview: "The project studies land subsidence across Metro Manila’s CAMANAVA corridor, with the goal of mapping spatial patterns and exploring how they could change over time.",
    approach: "The planned modeling work pairs ConvLSTM and Random Forest approaches. The decision-support direction includes risk maps, SHAP explanations, and local diagnostic cards.",
    currentState: "This research is in progress. Results and model performance are not final.",
    visualLabel: "SPATIAL SIGNAL / 001",
    visualCode: "CAMANAVA · METRO MANILA",
  },
  {
    index: "02",
    slug: "dealbreaker-marketplace",
    title: "DealBreaker Marketplace Intelligence",
    titleLines: ["DealBreaker", "Marketplace Intelligence"],
    label: "ETL · DATA ANALYTICS",
    state: "BUILT",
    description: "A local-first Facebook Marketplace tool that turns selected listings into structured price, specification, location, and condition data for comparison.",
    stack: ["Python", "ETL", "Data Analysis", "Automation"],
    accent: "blue",
    anchor: "marketplace",
    role: "Data analysis & automation",
    period: "PROJECT BUILD",
    overview: "Marketplace listings mix useful details with inconsistent wording and structure. DealBreaker turns selected listings into fields that are easier to compare and analyze.",
    approach: "The workflow organizes listing details around price, specifications, location, and condition, then structures them as a local dataset for comparison.",
    currentState: "A local-first project focused on turning scattered listing information into a consistent comparison view.",
    visualLabel: "LISTING SIGNAL / 002",
    visualCode: "PRICE · SPECS · LOCATION",
  },
  {
    index: "03",
    slug: "canvas-lms-scraper",
    title: "Canvas LMS Scraper",
    titleLines: ["Canvas LMS", "Scraper"],
    label: "WEB AUTOMATION · PARSING",
    state: "BUILT",
    description: "Turns Canvas assessment content into searchable data for analysis in an interactive dashboard.",
    stack: ["Python", "DOM Parsing", "Automation", "Dashboard"],
    accent: "peach",
    anchor: "canvas",
    role: "Web automation & parsing",
    period: "PROJECT BUILD",
    overview: "Assessment content is easier to work with when it can be searched and organized. This project turns Canvas assessment pages into structured data for dashboard analysis.",
    approach: "The browser-facing workflow reads assessment content from Canvas pages and organizes questions into records that can be searched and explored.",
    currentState: "A browser-based collection and parsing project built around structured assessment data.",
    visualLabel: "CONTENT SIGNAL / 003",
    visualCode: "PAGE → STRUCTURED DATA",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
