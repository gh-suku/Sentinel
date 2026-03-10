export enum VulnerabilityCategory {
  SECURITY = "Security",
  PERFORMANCE = "Performance",
  ARCHITECTURE = "Architecture",
}

export enum Severity {
  CRITICAL = "Critical",
  HIGH = "High",
  MEDIUM = "Medium",
  LOW = "Low",
}

export interface Vulnerability {
  id: string;
  title: string;
  description: string;
  category: VulnerabilityCategory;
  severity: Severity;
  location?: string;
  recommendation: string;
}

export interface AnalysisResult {
  vulnerabilities: Vulnerability[];
  summary: string;
  score: number; // 0-100
}

export interface FileAnalysisResult {
  fileName: string;
  filePath: string;
  result: AnalysisResult | null;
  status: 'pending' | 'analyzing' | 'completed' | 'error';
  error?: string;
}

export interface CodebaseAnalysisResult {
  files: FileAnalysisResult[];
  overallSummary: string;
  overallScore: number;
  totalVulnerabilities: number;
}
