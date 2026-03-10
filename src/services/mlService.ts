import { Vulnerability, VulnerabilityCategory, Severity, AnalysisResult } from "../types";

// Local ML-based vulnerability detection without using Gemini tokens
export class MLAnalyzer {
  // Security patterns that can be detected locally
  private securityPatterns = {
    hardcodedSecrets: [
      /api[_-]?key\s*[:=]\s*['"][^'"]+['"]/gi,
      /password\s*[:=]\s*['"][^'"]+['"]/gi,
      /secret\s*[:=]\s*['"][^'"]+['"]/gi,
      /token\s*[:=]\s*['"][^'"]+['"]/gi,
      /aws[_-]?secret\s*[:=]\s*['"][^'"]+['"]/gi,
      /private[_-]?key\s*[:=]\s*['"][^'"]+['"]/gi,
    ],
    sqlInjection: [
      /query\s*\(\s*['"`].*\$|query\s*\(\s*['"`].*\+/gi,
      /execute\s*\(\s*['"`].*\$|execute\s*\(\s*['"`].*\+/gi,
      /sql\s*=\s*['"`].*\+/gi,
    ],
    xssVulnerabilities: [
      /innerHTML\s*=|dangerouslySetInnerHTML/gi,
      /eval\s*\(/gi,
      /document\.write\s*\(/gi,
    ],
    insecureHeaders: [
      /no-cache|no-store/gi,
      /x-frame-options/gi,
      /x-content-type-options/gi,
    ],
    weakCrypto: [
      /md5|sha1|des|rc4/gi,
      /Math\.random\s*\(\)/gi,
    ],
  };

  private performancePatterns = {
    inefficientLoops: [
      /for\s*\([^)]*\)\s*{[^}]*for\s*\(/gi, // nested loops
      /while\s*\([^)]*\)\s*{[^}]*while\s*\(/gi,
    ],
    largeAssets: [
      /import.*from\s*['"][^'"]*\.(png|jpg|jpeg|gif|mp4|webm)['"]/gi,
    ],
    memoryLeaks: [
      /setInterval\s*\([^)]*\)/gi,
      /addEventListener\s*\([^)]*\)/gi,
    ],
    slowQueries: [
      /SELECT\s*\*\s*FROM/gi,
      /N\+1\s*query/gi,
    ],
  };

  private architecturePatterns = {
    singlePointOfFailure: [
      /if\s*\([^)]*\)\s*return|throw\s*new\s*Error/gi,
    ],
    poorErrorHandling: [
      /catch\s*\(\s*\)\s*{}/gi,
      /catch\s*\([^)]*\)\s*{\s*}/gi,
    ],
    scalabilityIssues: [
      /global\s+variable|window\./gi,
      /localStorage|sessionStorage/gi,
    ],
  };

  analyzeCode(content: string): AnalysisResult {
    const vulnerabilities: Vulnerability[] = [];
    let score = 100;

    // Security analysis
    const securityIssues = this.detectSecurityIssues(content);
    vulnerabilities.push(...securityIssues);
    score -= securityIssues.length * 15;

    // Performance analysis
    const performanceIssues = this.detectPerformanceIssues(content);
    vulnerabilities.push(...performanceIssues);
    score -= performanceIssues.length * 10;

    // Architecture analysis
    const architectureIssues = this.detectArchitectureIssues(content);
    vulnerabilities.push(...architectureIssues);
    score -= architectureIssues.length * 8;

    score = Math.max(0, Math.min(100, score));

    const summary = this.generateSummary(vulnerabilities, score);

    return {
      vulnerabilities,
      summary,
      score,
    };
  }

  private detectSecurityIssues(content: string): Vulnerability[] {
    const issues: Vulnerability[] = [];
    let id = 1;

    // Hardcoded secrets
    if (this.securityPatterns.hardcodedSecrets.some(pattern => pattern.test(content))) {
      issues.push({
        id: `sec-${id++}`,
        title: "Hardcoded Secrets Detected",
        description: "Found potential hardcoded API keys, passwords, or tokens in the code.",
        category: VulnerabilityCategory.SECURITY,
        severity: Severity.CRITICAL,
        recommendation: "Move all secrets to environment variables or a secure vault. Never commit secrets to version control.",
      });
    }

    // SQL Injection
    if (this.securityPatterns.sqlInjection.some(pattern => pattern.test(content))) {
      issues.push({
        id: `sec-${id++}`,
        title: "Potential SQL Injection",
        description: "Found string concatenation in SQL queries which could lead to SQL injection attacks.",
        category: VulnerabilityCategory.SECURITY,
        severity: Severity.CRITICAL,
        recommendation: "Use parameterized queries or prepared statements to prevent SQL injection.",
      });
    }

    // XSS Vulnerabilities
    if (this.securityPatterns.xssVulnerabilities.some(pattern => pattern.test(content))) {
      issues.push({
        id: `sec-${id++}`,
        title: "XSS Vulnerability Risk",
        description: "Found potentially unsafe DOM manipulation that could lead to XSS attacks.",
        category: VulnerabilityCategory.SECURITY,
        severity: Severity.HIGH,
        recommendation: "Use safe DOM methods or sanitize user input. Avoid innerHTML and eval().",
      });
    }

    // Weak Cryptography
    if (this.securityPatterns.weakCrypto.some(pattern => pattern.test(content))) {
      issues.push({
        id: `sec-${id++}`,
        title: "Weak Cryptography Algorithm",
        description: "Found usage of weak or deprecated cryptographic algorithms.",
        category: VulnerabilityCategory.SECURITY,
        severity: Severity.HIGH,
        recommendation: "Use modern cryptographic algorithms like SHA-256, AES-256, or bcrypt.",
      });
    }

    return issues;
  }

  private detectPerformanceIssues(content: string): Vulnerability[] {
    const issues: Vulnerability[] = [];
    let id = 1;

    // Nested loops
    if (this.performancePatterns.inefficientLoops.some(pattern => pattern.test(content))) {
      issues.push({
        id: `perf-${id++}`,
        title: "Nested Loops Detected",
        description: "Found nested loops which can cause O(n²) or worse time complexity.",
        category: VulnerabilityCategory.PERFORMANCE,
        severity: Severity.MEDIUM,
        recommendation: "Optimize nested loops using data structures like maps or sets for O(n) complexity.",
      });
    }

    // Memory leaks from intervals
    if (this.performancePatterns.memoryLeaks.some(pattern => pattern.test(content))) {
      issues.push({
        id: `perf-${id++}`,
        title: "Potential Memory Leak",
        description: "Found setInterval or addEventListener without proper cleanup.",
        category: VulnerabilityCategory.PERFORMANCE,
        severity: Severity.MEDIUM,
        recommendation: "Always clear intervals with clearInterval() and remove event listeners with removeEventListener().",
      });
    }

    // SELECT * queries
    if (this.performancePatterns.slowQueries.some(pattern => pattern.test(content))) {
      issues.push({
        id: `perf-${id++}`,
        title: "Inefficient Database Query",
        description: "Found SELECT * which fetches all columns unnecessarily.",
        category: VulnerabilityCategory.PERFORMANCE,
        severity: Severity.LOW,
        recommendation: "Specify only required columns in SELECT statements to reduce data transfer.",
      });
    }

    return issues;
  }

  private detectArchitectureIssues(content: string): Vulnerability[] {
    const issues: Vulnerability[] = [];
    let id = 1;

    // Poor error handling
    if (this.architecturePatterns.poorErrorHandling.some(pattern => pattern.test(content))) {
      issues.push({
        id: `arch-${id++}`,
        title: "Empty Error Handler",
        description: "Found empty catch blocks that silently ignore errors.",
        category: VulnerabilityCategory.ARCHITECTURE,
        severity: Severity.MEDIUM,
        recommendation: "Always log errors and handle them appropriately. Empty catch blocks hide bugs.",
      });
    }

    // Scalability issues
    if (this.architecturePatterns.scalabilityIssues.some(pattern => pattern.test(content))) {
      issues.push({
        id: `arch-${id++}`,
        title: "Scalability Concern",
        description: "Found global variables or client-side storage that may not scale.",
        category: VulnerabilityCategory.ARCHITECTURE,
        severity: Severity.LOW,
        recommendation: "Use proper state management and avoid global variables for better scalability.",
      });
    }

    return issues;
  }

  private generateSummary(vulnerabilities: Vulnerability[], score: number): string {
    const critical = vulnerabilities.filter(v => v.severity === Severity.CRITICAL).length;
    const high = vulnerabilities.filter(v => v.severity === Severity.HIGH).length;
    const medium = vulnerabilities.filter(v => v.severity === Severity.MEDIUM).length;
    const low = vulnerabilities.filter(v => v.severity === Severity.LOW).length;

    let summary = `Analysis complete. Found ${vulnerabilities.length} issues. `;
    if (critical > 0) summary += `${critical} critical, `;
    if (high > 0) summary += `${high} high, `;
    if (medium > 0) summary += `${medium} medium, `;
    if (low > 0) summary += `${low} low. `;
    summary += `Overall score: ${score}/100.`;

    return summary;
  }
}

export const mlAnalyzer = new MLAnalyzer();
