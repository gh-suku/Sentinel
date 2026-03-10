import { AnalysisResult, Vulnerability } from "../types";
import { mlAnalyzer } from "./mlService";
import { cacheService } from "./cacheService";
import { analyzeCode as analyzeWithGemini } from "./geminiService";

interface AnalysisConfig {
  useML: boolean; // Use local ML analysis
  useGemini: boolean; // Use Gemini for complex analysis
  useCache: boolean; // Use caching
  mlThreshold: number; // If ML score is above this, skip Gemini (0-100)
}

const DEFAULT_CONFIG: AnalysisConfig = {
  useML: true,
  useGemini: true,
  useCache: true,
  mlThreshold: 75, // If ML finds score >= 75, skip Gemini
};

export class HybridAnalysisService {
  private config: AnalysisConfig;
  private analysisStats = {
    totalAnalyses: 0,
    mlOnly: 0,
    geminiOnly: 0,
    hybrid: 0,
    cached: 0,
    tokensSaved: 0,
  };

  constructor(config: Partial<AnalysisConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  async analyze(
    content: string,
    isUrl: boolean = false,
    forceGemini: boolean = false
  ): Promise<AnalysisResult> {
    this.analysisStats.totalAnalyses++;

    // Check cache first
    if (this.config.useCache && !forceGemini) {
      const cached = cacheService.get(content);
      if (cached) {
        this.analysisStats.cached++;
        this.analysisStats.tokensSaved += 1000; // Estimate tokens saved
        return cached;
      }
    }

    // For URLs, always use Gemini (can't analyze URLs locally)
    if (isUrl) {
      const result = await analyzeWithGemini(content, true);
      if (this.config.useCache) {
        cacheService.set(content, result);
      }
      this.analysisStats.geminiOnly++;
      return result;
    }

    // Use ML analysis first
    if (this.config.useML && !forceGemini) {
      const mlResult = this.performMLAnalysis(content);

      // If ML found critical issues or score is low, use Gemini for deeper analysis
      const hasCritical = mlResult.vulnerabilities.some(v => v.severity === "Critical");
      const shouldUseGemini = this.config.useGemini && (hasCritical || mlResult.score < this.config.mlThreshold);

      if (shouldUseGemini) {
        // Enhance ML results with Gemini analysis
        const geminiResult = await analyzeWithGemini(content, false);
        const hybridResult = this.mergeResults(mlResult, geminiResult);

        if (this.config.useCache) {
          cacheService.set(content, hybridResult);
        }
        this.analysisStats.hybrid++;
        this.analysisStats.tokensSaved += 500; // Partial token savings
        return hybridResult;
      } else {
        // ML analysis is sufficient
        if (this.config.useCache) {
          cacheService.set(content, mlResult);
        }
        this.analysisStats.mlOnly++;
        this.analysisStats.tokensSaved += 1000; // Full token savings
        return mlResult;
      }
    }

    // Fallback to Gemini only
    const result = await analyzeWithGemini(content, false);
    if (this.config.useCache) {
      cacheService.set(content, result);
    }
    this.analysisStats.geminiOnly++;
    return result;
  }

  private performMLAnalysis(content: string): AnalysisResult {
    return mlAnalyzer.analyzeCode(content);
  }

  private mergeResults(mlResult: AnalysisResult, geminiResult: AnalysisResult): AnalysisResult {
    // Combine vulnerabilities from both sources, avoiding duplicates
    const combinedVulnerabilities = this.deduplicateVulnerabilities([
      ...mlResult.vulnerabilities,
      ...geminiResult.vulnerabilities,
    ]);

    // Use average of scores
    const averageScore = Math.round((mlResult.score + geminiResult.score) / 2);

    // Combine summaries
    const summary = `ML Analysis: ${mlResult.summary} Gemini Analysis: ${geminiResult.summary}`;

    return {
      vulnerabilities: combinedVulnerabilities,
      summary,
      score: averageScore,
    };
  }

  private deduplicateVulnerabilities(vulnerabilities: Vulnerability[]): Vulnerability[] {
    const seen = new Set<string>();
    const unique: Vulnerability[] = [];

    for (const vuln of vulnerabilities) {
      // Create a key based on title and category to detect duplicates
      const key = `${vuln.title}-${vuln.category}`;
      if (!seen.has(key)) {
        seen.add(key);
        unique.push(vuln);
      }
    }

    return unique;
  }

  getStats() {
    return {
      ...this.analysisStats,
      efficiency: `${Math.round((this.analysisStats.tokensSaved / (this.analysisStats.totalAnalyses * 1000)) * 100)}% tokens saved`,
    };
  }

  resetStats() {
    this.analysisStats = {
      totalAnalyses: 0,
      mlOnly: 0,
      geminiOnly: 0,
      hybrid: 0,
      cached: 0,
      tokensSaved: 0,
    };
  }

  updateConfig(config: Partial<AnalysisConfig>) {
    this.config = { ...this.config, ...config };
  }
}

export const hybridAnalysisService = new HybridAnalysisService();
