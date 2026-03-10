# Visual Guide - ML Integration Features

## Settings Panel

```
┌─────────────────────────────────────────────────────────┐
│  ⚙️ Analysis Settings                              [X]  │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ☑ Use Local ML Analysis                               │
│    Fast pattern detection without using Gemini tokens  │
│                                                         │
│  ☑ Use Gemini AI                                       │
│    Deep analysis for complex issues (uses tokens)      │
│                                                         │
│  ☑ Enable Caching                                      │
│    Reuse previous analysis results (24-hour cache)     │
│                                                         │
│  ML Confidence Threshold: 75%                          │
│  ├─────────────────────────────────────────────────┤   │
│  If ML score is above this, skip Gemini analysis       │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │ Analysis Statistics                             │   │
│  ├─────────────────────────────────────────────────┤   │
│  │ Total Analyses: 42                              │   │
│  │ ML Only: 25                                     │   │
│  │ Hybrid: 12                                      │   │
│  │ Cached: 5                                       │   │
│  │ Tokens Saved: ~21,000 ✅                        │   │
│  │ Efficiency: 70% tokens saved ✅                 │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  [Cancel]                              [Save Settings]  │
└─────────────────────────────────────────────────────────┘
```

## Analysis Decision Tree

```
                    User Input
                        │
                        ▼
                  ┌──────────────┐
                  │ Check Cache  │
                  └──────┬───────┘
                         │
            ┌────────────┴────────────┐
            │                         │
          Found                    Not Found
            │                         │
            ▼                         ▼
        Return Cached          ┌──────────────┐
        Result ✅              │ Run ML       │
                               │ Analysis     │
                               └──────┬───────┘
                                      │
                          ┌───────────┴───────────┐
                          │                       │
                    Score >= 75%?          Critical Issues?
                          │                       │
                    YES   │   NO            YES   │   NO
                          │                       │
                          ▼                       ▼
                    Return ML Result      Use Gemini AI
                    (Save Tokens) ✅      (Hybrid Mode)
                                              │
                                              ▼
                                    ┌──────────────────┐
                                    │ Merge Results    │
                                    │ Deduplicate      │
                                    │ Average Scores   │
                                    └────────┬─────────┘
                                             │
                                             ▼
                                    ┌──────────────────┐
                                    │ Cache Results    │
                                    │ Return to User   │
                                    └──────────────────┘
```

## Token Consumption Comparison

### Before ML Integration
```
Analysis 1: ████████████████████ 1000 tokens
Analysis 2: ████████████████████ 1000 tokens
Analysis 3: ████████████████████ 1000 tokens
Analysis 4: ████████████████████ 1000 tokens
Analysis 5: ████████████████████ 1000 tokens
           ─────────────────────────────────
Total:     ████████████████████ 5000 tokens
```

### After ML Integration
```
Analysis 1: ░░░░░░░░░░░░░░░░░░░░ 0 tokens (ML)
Analysis 2: ██████████░░░░░░░░░░ 500 tokens (Hybrid)
Analysis 3: ░░░░░░░░░░░░░░░░░░░░ 0 tokens (Cached)
Analysis 4: ░░░░░░░░░░░░░░░░░░░░ 0 tokens (ML)
Analysis 5: ██████████░░░░░░░░░░ 500 tokens (Hybrid)
           ─────────────────────────────────
Total:     ████░░░░░░░░░░░░░░░░ 1000 tokens (80% saved!)
```

## Feature Comparison

```
┌──────────────────┬──────────────┬──────────────┬──────────────┐
│ Feature          │ ML Only      │ Hybrid       │ Gemini Only  │
├──────────────────┼──────────────┼──────────────┼──────────────┤
│ Speed            │ ⚡⚡⚡ Fast   │ ⚡⚡ Medium  │ ⚡ Slow      │
│ Cost             │ 💰 Free      │ 💰💰 Low    │ 💰💰💰 High │
│ Accuracy         │ ⭐⭐⭐      │ ⭐⭐⭐⭐   │ ⭐⭐⭐⭐⭐  │
│ Complexity       │ Simple       │ Balanced     │ Complex      │
│ Best For         │ Quick checks │ General use  │ Critical     │
└──────────────────┴──────────────┴──────────────┴──────────────┘
```

## Analysis Flow Visualization

### Single Code Analysis
```
┌─────────────────────────────────────────────────────────┐
│ User Pastes Code                                        │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │ HybridAnalysisService  │
        │ .analyze()             │
        └────────────┬───────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
        ▼                         ▼
    ┌────────┐            ┌──────────────┐
    │ Cache  │            │ ML Analyzer  │
    │ Check  │            │              │
    └────┬───┘            └────┬─────────┘
         │                     │
    Hit? │                     │ Score?
         │                     │
    ┌────┴─────────────────────┴────┐
    │                               │
    ▼                               ▼
Return Cached              ┌─────────────────┐
Result                     │ Use Gemini?     │
                           └────┬────────┬───┘
                                │        │
                              YES       NO
                                │        │
                                ▼        ▼
                          ┌──────────┐  Return
                          │ Gemini   │  ML Result
                          │ Analysis │
                          └────┬─────┘
                               │
                               ▼
                          ┌──────────────┐
                          │ Merge        │
                          │ Results      │
                          └────┬─────────┘
                               │
                               ▼
                          ┌──────────────┐
                          │ Cache &      │
                          │ Return       │
                          └──────────────┘
```

### Codebase Analysis
```
┌─────────────────────────────────────────────────────────┐
│ User Selects Folder                                     │
└────────────────────┬────────────────────────────────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │ Filter Files           │
        │ - Remove .hidden       │
        │ - Remove node_modules  │
        │ - Keep source files    │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │ For Each File:         │
        │ 1. Read content        │
        │ 2. Analyze (Hybrid)    │
        │ 3. Update progress     │
        │ 4. Accumulate results  │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │ Calculate Overall:     │
        │ - Average score        │
        │ - Total vulns          │
        │ - Generate summary     │
        └────────────┬───────────┘
                     │
                     ▼
        ┌────────────────────────┐
        │ Display Results:       │
        │ - Overall summary      │
        │ - File breakdown       │
        │ - Expandable details   │
        └────────────────────────┘
```

## Statistics Dashboard

```
┌─────────────────────────────────────────────────────────┐
│ Analysis Statistics                                     │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ Total Analyses:        42                              │
│ ████████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│                                                         │
│ ML Only:               25 (59%)                         │
│ ████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│                                                         │
│ Hybrid:                12 (29%)                         │
│ ██████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│                                                         │
│ Cached:                5 (12%)                          │
│ ██░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│                                                         │
│ Tokens Saved:          ~21,000 ✅                       │
│ ████████████████████████████░░░░░░░░░░░░░░░░░░░░░░░░  │
│                                                         │
│ Efficiency:            70% tokens saved ✅              │
│ ████████████████████████████░░░░░░░░░░░░░░░░░░░░░░░░  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Configuration Presets

### Preset 1: Fast & Cheap
```
┌─────────────────────────────────────────────────────────┐
│ Fast & Cheap (ML Only)                                  │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ ✓ Use Local ML Analysis                                │
│ ✗ Use Gemini AI                                        │
│ ✓ Enable Caching                                       │
│ ML Threshold: 100%                                     │
│                                                         │
│ Speed:    ⚡⚡⚡ Very Fast                              │
│ Cost:     💰 Free                                      │
│ Accuracy: ⭐⭐⭐ Good                                  │
│                                                         │
│ Best for: Quick checks, pre-commit hooks               │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Preset 2: Balanced (Default)
```
┌─────────────────────────────────────────────────────────┐
│ Balanced (Hybrid)                                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ ✓ Use Local ML Analysis                                │
│ ✓ Use Gemini AI                                        │
│ ✓ Enable Caching                                       │
│ ML Threshold: 75%                                      │
│                                                         │
│ Speed:    ⚡⚡ Medium                                   │
│ Cost:     💰💰 Low                                     │
│ Accuracy: ⭐⭐⭐⭐ Excellent                           │
│                                                         │
│ Best for: General use, good balance                    │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Preset 3: Thorough
```
┌─────────────────────────────────────────────────────────┐
│ Thorough (Gemini Only)                                  │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ ✗ Use Local ML Analysis                                │
│ ✓ Use Gemini AI                                        │
│ ✓ Enable Caching                                       │
│ ML Threshold: 0%                                       │
│                                                         │
│ Speed:    ⚡ Slow                                       │
│ Cost:     💰💰💰 High                                  │
│ Accuracy: ⭐⭐⭐⭐⭐ Perfect                            │
│                                                         │
│ Best for: Critical security reviews                    │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Vulnerability Detection Coverage

```
Security Issues (5 patterns)
├─ Hardcoded Secrets        ✅ Detected
├─ SQL Injection            ✅ Detected
├─ XSS Vulnerabilities      ✅ Detected
├─ Weak Cryptography        ✅ Detected
└─ Insecure Headers         ✅ Detected

Performance Issues (4 patterns)
├─ Nested Loops             ✅ Detected
├─ Memory Leaks             ✅ Detected
├─ Inefficient Queries      ✅ Detected
└─ Large Assets             ✅ Detected

Architecture Issues (3 patterns)
├─ Empty Error Handlers     ✅ Detected
├─ Global Variables         ✅ Detected
└─ Scalability Issues       ✅ Detected

Total: 12 ML Patterns + Gemini Deep Analysis
```

## Performance Metrics

```
Operation                  Time        Tokens
─────────────────────────────────────────────
ML Analysis               10-50ms      0
Cache Hit                 <1ms         0
Gemini API Call           1-5s         1000
Hybrid (ML + Gemini)      1-5s         500
Cached Result             <1ms         0

Average Savings: 70% tokens, 50% time
```

## User Journey

```
1. User Opens App
   ↓
2. Clicks Settings (⚙️)
   ↓
3. Configures Preferences
   ├─ Toggle ML
   ├─ Toggle Gemini
   ├─ Toggle Caching
   └─ Adjust Threshold
   ↓
4. Analyzes Code
   ├─ Single Code
   ├─ Codebase
   └─ Live Website
   ↓
5. Views Results
   ├─ Vulnerabilities
   ├─ Recommendations
   └─ Statistics
   ↓
6. Sees Token Savings
   ├─ Tokens Saved: ~21,000
   ├─ Efficiency: 70%
   └─ Cost Reduction: Significant
```

## Integration Points

```
┌─────────────────────────────────────────────────────────┐
│ App.tsx                                                 │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ ├─ Navbar.tsx                                          │
│ │  └─ AnalysisSettings.tsx                             │
│ │     ├─ HybridAnalysisService                         │
│ │     ├─ MLAnalyzer                                    │
│ │     ├─ CacheService                                  │
│ │     └─ GeminiService                                 │
│ │                                                      │
│ ├─ Sidebar.tsx                                         │
│ ├─ AnalysisPanel.tsx                                   │
│ ├─ ResultsPanel.tsx                                    │
│ ├─ Chatbot.tsx                                         │
│ └─ Footer.tsx                                          │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

---

This visual guide helps understand the ML integration at a glance. For detailed information, see the documentation files.
