# Customizing ML Patterns

## Overview

The ML analyzer uses regex patterns to detect vulnerabilities. You can easily add custom patterns for your specific needs.

## Adding Custom Security Patterns

Edit `src/services/mlService.ts` and add patterns to the `securityPatterns` object:

```typescript
private securityPatterns = {
  hardcodedSecrets: [
    /api[_-]?key\s*[:=]\s*['"][^'"]+['"]/gi,
    // Add your custom pattern here:
    /your_custom_pattern/gi,
  ],
  // ... other patterns
};
```

## Example: Detect Hardcoded Database URLs

```typescript
// In mlService.ts, add to securityPatterns:
databaseUrls: [
  /mongodb:\/\/[^@]*:[^@]*@/gi,  // MongoDB with credentials
  /postgres:\/\/[^@]*:[^@]*@/gi, // PostgreSQL with credentials
  /mysql:\/\/[^@]*:[^@]*@/gi,    // MySQL with credentials
],
```

Then add detection in `detectSecurityIssues()`:

```typescript
// Hardcoded database URLs
if (this.securityPatterns.databaseUrls.some(pattern => pattern.test(content))) {
  issues.push({
    id: `sec-${id++}`,
    title: "Hardcoded Database Credentials",
    description: "Found database connection strings with embedded credentials.",
    category: VulnerabilityCategory.SECURITY,
    severity: Severity.CRITICAL,
    recommendation: "Use environment variables for database credentials.",
  });
}
```

## Example: Detect Insecure Dependencies

```typescript
// In performancePatterns:
insecureDependencies: [
  /require\s*\(\s*['"]lodash['"]\s*\)/gi,  // Old lodash
  /import.*from\s*['"]moment['"]/gi,       // Moment.js (deprecated)
],
```

Then add detection in `detectPerformanceIssues()`:

```typescript
if (this.performancePatterns.insecureDependencies.some(pattern => pattern.test(content))) {
  issues.push({
    id: `perf-${id++}`,
    title: "Deprecated Dependency",
    description: "Found usage of deprecated or outdated library.",
    category: VulnerabilityCategory.PERFORMANCE,
    severity: Severity.MEDIUM,
    recommendation: "Update to modern alternatives.",
  });
}
```

## Example: Detect Framework-Specific Issues

### React Issues

```typescript
// In securityPatterns:
reactXSS: [
  /dangerouslySetInnerHTML\s*=\s*{/gi,
  /innerHTML\s*=/gi,
],

// In detectSecurityIssues():
if (this.securityPatterns.reactXSS.some(pattern => pattern.test(content))) {
  issues.push({
    id: `sec-${id++}`,
    title: "React XSS Vulnerability",
    description: "Found dangerouslySetInnerHTML or innerHTML usage.",
    category: VulnerabilityCategory.SECURITY,
    severity: Severity.HIGH,
    recommendation: "Use React's built-in escaping or sanitize with DOMPurify.",
  });
}
```

### Node.js Issues

```typescript
// In securityPatterns:
nodeExec: [
  /exec\s*\(\s*['"`]/gi,
  /spawn\s*\(\s*['"`]/gi,
  /eval\s*\(/gi,
],

// In detectSecurityIssues():
if (this.securityPatterns.nodeExec.some(pattern => pattern.test(content))) {
  issues.push({
    id: `sec-${id++}`,
    title: "Command Injection Risk",
    description: "Found exec/spawn/eval with potential command injection.",
    category: VulnerabilityCategory.SECURITY,
    severity: Severity.CRITICAL,
    recommendation: "Use safer alternatives or validate all inputs.",
  });
}
```

## Pattern Writing Tips

### 1. Use Case-Insensitive Matching
```typescript
/pattern/gi  // 'g' = global, 'i' = case-insensitive
```

### 2. Handle Whitespace Variations
```typescript
// Bad: /api_key\s*=\s*['"]secret['"]/
// Good: /api[_-]?key\s*[:=]\s*['"][^'"]+['"]/
```

### 3. Avoid False Positives
```typescript
// Bad: /password/gi  (matches "password123", "password_reset", etc.)
// Good: /password\s*[:=]\s*['"][^'"]+['"]/  (matches assignments only)
```

### 4. Test Your Patterns
```typescript
// Test in browser console:
const pattern = /your_pattern/gi;
const testCode = `your test code`;
console.log(pattern.test(testCode));  // true or false
```

## Adding Custom Severity Levels

Modify vulnerability severity based on context:

```typescript
private detectSecurityIssues(content: string): Vulnerability[] {
  const issues: Vulnerability[] = [];
  
  // Check if in production code
  const isProduction = content.includes('process.env.NODE_ENV === "production"');
  
  // Adjust severity based on context
  const severity = isProduction ? Severity.CRITICAL : Severity.HIGH;
  
  issues.push({
    id: `sec-001`,
    title: "Potential Issue",
    description: "...",
    category: VulnerabilityCategory.SECURITY,
    severity,  // Dynamic severity
    recommendation: "...",
  });
  
  return issues;
}
```

## Adding Custom Scoring

Modify how scores are calculated:

```typescript
analyzeCode(content: string): AnalysisResult {
  const vulnerabilities: Vulnerability[] = [];
  let score = 100;

  // Security analysis
  const securityIssues = this.detectSecurityIssues(content);
  vulnerabilities.push(...securityIssues);
  
  // Custom scoring: weight critical issues more heavily
  const criticalCount = securityIssues.filter(v => v.severity === Severity.CRITICAL).length;
  score -= criticalCount * 25;  // 25 points per critical
  score -= (securityIssues.length - criticalCount) * 10;  // 10 points per other

  // ... rest of scoring
  
  return { vulnerabilities, summary, score };
}
```

## Adding Custom Recommendations

Create a recommendation engine:

```typescript
private getRecommendation(title: string, severity: Severity): string {
  const recommendations: Record<string, string> = {
    "Hardcoded Secrets": "Move to .env file and use process.env",
    "SQL Injection": "Use parameterized queries",
    "XSS Vulnerability": "Sanitize user input with DOMPurify",
    // Add more...
  };
  
  return recommendations[title] || "Review and fix this issue.";
}
```

## Performance Optimization

### 1. Compile Patterns Once
```typescript
// Current (good):
private securityPatterns = {
  hardcodedSecrets: [/pattern/gi],
};

// Even better - compile once:
private readonly HARDCODED_SECRETS = /pattern/gi;
```

### 2. Early Exit
```typescript
detectSecurityIssues(content: string): Vulnerability[] {
  const issues: Vulnerability[] = [];
  
  // Exit early if no potential issues
  if (!content.includes('password') && !content.includes('key')) {
    return issues;
  }
  
  // Continue with detailed analysis...
}
```

### 3. Limit Pattern Matching
```typescript
// Instead of checking entire file:
const lines = content.split('\n');
for (const line of lines) {
  if (pattern.test(line)) {
    // Found issue
  }
}
```

## Testing Custom Patterns

Create a test file:

```typescript
// test-patterns.ts
import { mlAnalyzer } from './services/mlService';

const testCases = [
  {
    name: "Hardcoded API Key",
    code: `const API_KEY = "sk-1234567890";`,
    shouldDetect: true,
  },
  {
    name: "Safe API Key",
    code: `const API_KEY = process.env.API_KEY;`,
    shouldDetect: false,
  },
];

testCases.forEach(test => {
  const result = mlAnalyzer.analyzeCode(test.code);
  const detected = result.vulnerabilities.length > 0;
  console.log(`${test.name}: ${detected === test.shouldDetect ? '✓' : '✗'}`);
});
```

## Common Patterns Library

### Security
```typescript
// API Keys
/api[_-]?key\s*[:=]\s*['"][^'"]+['"]/gi

// Passwords
/password\s*[:=]\s*['"][^'"]+['"]/gi

// AWS Credentials
/aws[_-]?secret\s*[:=]\s*['"][^'"]+['"]/gi

// Private Keys
/private[_-]?key\s*[:=]\s*['"][^'"]+['"]/gi

// JWT Tokens
/jwt\s*[:=]\s*['"][^'"]+['"]/gi
```

### Performance
```typescript
// Nested loops
/for\s*\([^)]*\)\s*{[^}]*for\s*\(/gi

// Inefficient queries
/SELECT\s*\*\s*FROM/gi

// Memory leaks
/setInterval\s*\([^)]*\)/gi
```

### Architecture
```typescript
// Global variables
/^(var|let|const)\s+\w+\s*=/gm

// Empty catch blocks
/catch\s*\([^)]*\)\s*{\s*}/gi

// TODO comments
/TODO|FIXME|HACK/gi
```

## Next Steps

1. Identify patterns specific to your codebase
2. Add them to `mlService.ts`
3. Test with sample code
4. Monitor detection accuracy
5. Refine patterns based on results

## Resources

- [Regex Tester](https://regex101.com/)
- [JavaScript Regex Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions)
- [OWASP Patterns](https://owasp.org/www-community/attacks/)
