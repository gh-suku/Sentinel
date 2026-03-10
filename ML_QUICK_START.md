# ML Integration - Quick Start Guide

## What Changed?

Your Sentinel AI now uses **hybrid analysis** combining:
- **Local ML** for fast pattern detection (no tokens)
- **Gemini AI** for complex analysis (uses tokens)
- **Caching** to avoid re-analyzing code

## How It Works

```
Your Code
   ↓
Check Cache (24-hour)
   ↓
Run Local ML Analysis (instant, free)
   ↓
Is score good enough? → YES → Return Results ✅
   ↓ NO
Use Gemini AI (thorough, costs tokens)
   ↓
Merge & Cache Results
   ↓
Return to User
```

## Expected Token Savings

| Scenario | Tokens Used | Savings |
|----------|------------|---------|
| Simple code (ML sufficient) | 0 | 100% |
| Complex code (hybrid) | 500 | 50% |
| Cached analysis | 0 | 100% |
| **Average** | **~300** | **~70%** |

## Using the Settings

1. Click **⚙️ Settings** in top-right corner
2. Configure:
   - **Use Local ML Analysis**: Enable pattern detection
   - **Use Gemini AI**: Enable deep analysis
   - **Enable Caching**: Reuse previous results
   - **ML Threshold**: When to skip Gemini (default: 75%)

3. View **Analysis Statistics** to see tokens saved

## Configuration Presets

### Fast & Cheap (ML Only)
```
✓ Use Local ML Analysis
✗ Use Gemini AI
✓ Enable Caching
ML Threshold: 100%
```
**Best for**: Quick checks, pre-commit hooks

### Balanced (Default)
```
✓ Use Local ML Analysis
✓ Use Gemini AI
✓ Enable Caching
ML Threshold: 75%
```
**Best for**: General use, good balance

### Thorough (Gemini Only)
```
✗ Use Local ML Analysis
✓ Use Gemini AI
✓ Enable Caching
ML Threshold: 0%
```
**Best for**: Critical security reviews

## What ML Detects

### Security
- Hardcoded secrets (API keys, passwords)
- SQL injection risks
- XSS vulnerabilities
- Weak cryptography
- Insecure headers

### Performance
- Nested loops (O(n²))
- Memory leaks
- Inefficient queries
- Large assets

### Architecture
- Empty error handlers
- Global variables
- Scalability issues

## Code Examples

### Use Hybrid Analysis
```typescript
import { hybridAnalysisService } from './services/hybridAnalysisService';

// Analyze code
const result = await hybridAnalysisService.analyze(codeContent);

// Get stats
const stats = hybridAnalysisService.getStats();
console.log(`Tokens saved: ${stats.tokensSaved}`);
```

### Use ML Only
```typescript
import { mlAnalyzer } from './services/mlService';

// Fast local analysis
const result = mlAnalyzer.analyzeCode(codeContent);
```

### Use Cache
```typescript
import { cacheService } from './services/cacheService';

// Check if cached
if (cacheService.has(codeContent)) {
  const result = cacheService.get(codeContent);
}

// Store result
cacheService.set(codeContent, analysisResult);
```

## Monitoring

Check the Settings panel to see:
- Total analyses performed
- How many used ML only
- How many used hybrid approach
- How many were cached
- **Total tokens saved** ✅

## Tips for Maximum Savings

1. **Enable Caching**: Reuses results for identical code
2. **Increase ML Threshold**: Skips Gemini for confident ML results
3. **Use ML-Only Mode**: For quick checks before full analysis
4. **Batch Analysis**: Analyze similar files together (better cache hits)

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Too many false positives | Increase ML threshold or disable ML |
| Missing vulnerabilities | Lower ML threshold or enable Gemini |
| Slow analysis | Enable caching or use ML-only mode |
| High token usage | Increase ML threshold or enable caching |

## Files Added

- `src/services/mlService.ts` - Local ML pattern detection
- `src/services/cacheService.ts` - Result caching
- `src/services/hybridAnalysisService.ts` - Orchestration layer
- `src/components/AnalysisSettings.tsx` - Settings UI
- `ML_INTEGRATION.md` - Full documentation
- `ML_QUICK_START.md` - This file

## Next Steps

1. ✅ Run your app: `npm run dev`
2. ✅ Click Settings (⚙️) to configure
3. ✅ Analyze code and watch tokens saved
4. ✅ Adjust settings based on your needs

## Questions?

See `ML_INTEGRATION.md` for detailed documentation.
