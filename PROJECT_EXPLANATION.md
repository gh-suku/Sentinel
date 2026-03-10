# Sentinel AI - Complete Project Explanation

## 📋 Project Overview

**Sentinel AI** is an enterprise-grade security auditing application that uses Google's Gemini AI to analyze code and applications for vulnerabilities, performance issues, and architectural concerns.

### Core Purpose
Provide developers and security teams with an intelligent tool to identify and fix security vulnerabilities, performance bottlenecks, and architectural issues in their applications.

---

## 🎯 Key Features

### 1. **Three Analysis Modes**

#### Mode 1: Codebase Analysis
- **What it does**: Scans entire project folders file-by-file
- **How it works**: 
  - User selects a project folder
  - App filters out hidden files and node_modules
  - Each file is analyzed sequentially
  - Real-time progress tracking
  - File-by-file results with expandable details
- **Use case**: Complete security audit of your entire project

#### Mode 2: Code Snippet Analysis
- **What it does**: Analyzes specific code blocks or files
- **How it works**:
  - User pastes code in text area
  - Single analysis request to Gemini AI
  - Instant results
- **Use case**: Quick analysis of suspicious code or code review

#### Mode 3: Live Website Scanning
- **What it does**: Analyzes deployed applications via URL
- **How it works**:
  - User enters website URL
  - Gemini AI analyzes the URL
  - Returns security findings
- **Use case**: Security audit of live applications

### 2. **Comprehensive Vulnerability Detection**

#### Security Issues
- Exposed API keys and secrets
- Insecure authentication methods
- Vulnerable dependencies
- Insecure headers
- SQL injection risks
- XSS vulnerabilities

#### Performance Issues
- Slow database queries
- Inefficient code patterns
- Memory leaks
- Large asset sizes
- Slow response times

#### Architecture Issues
- Scalability concerns
- Single points of failure
- Poor design patterns
- Infrastructure bottlenecks

### 3. **Detailed Reporting**

Each vulnerability includes:
- **Title**: Clear issue name
- **Description**: Detailed explanation
- **Category**: Security, Performance, or Architecture
- **Severity**: Critical, High, Medium, or Low
- **Location**: File and line reference
- **Recommendation**: Actionable fix suggestion

### 4. **Real-time Progress Tracking**
- Progress bar for codebase analysis
- Current file being analyzed
- Total files and issues count
- Overall health score (0-100)

### 5. **AI Chatbot Assistant**
- Floating chat widget
- Ask questions about vulnerabilities
- Get help with recommendations
- Learn security best practices

### 6. **Professional UI/UX**
- Responsive design (mobile, tablet, desktop)
- Smooth animations
- Intuitive navigation
- Professional styling
- Accessibility-first approach

---

## 🏗️ Architecture & Implementation

### Component Structure

```
App.tsx (Main Component)
├── Navbar (Top Navigation)
├── Sidebar (Left Navigation)
├── Main Content Area
│   ├── AnalysisPanel (Left Column)
│   │   ├── Mode Selection
│   │   ├── Input Handling
│   │   ├── Progress Tracking
│   │   └── Error Display
│   └── ResultsPanel (Right Column)
│       ├── Summary Card
│       ├── Vulnerability Cards
│       └── File Breakdown
├── Footer (Bottom)
└── Chatbot (Floating Widget)
```

### State Management

The app uses React hooks for state management:

```typescript
// Analysis Mode
const [mode, setMode] = useState<'SINGLE' | 'CODEBASE' | 'URL'>('SINGLE');

// Input Data
const [url, setUrl] = useState('');
const [singleCode, setSingleCode] = useState('');

// Analysis State
const [isAnalyzing, setIsAnalyzing] = useState(false);
const [progress, setProgress] = useState(0);
const [currentFile, setCurrentFile] = useState<string | null>(null);

// Results
const [singleResult, setSingleResult] = useState<AnalysisResult | null>(null);
const [codebaseResult, setCodebaseResult] = useState<CodebaseAnalysisResult | null>(null);

// Error Handling
const [error, setError] = useState<string | null>(null);
```

### Data Flow

```
User Input
    ↓
Validation
    ↓
API Call to Gemini AI
    ↓
Parse Response
    ↓
Update State
    ↓
Display Results
```

---

## 🔄 User Flow & Application Flow

### Complete User Journey

#### Step 1: User Arrives at App
```
User opens app
    ↓
Navbar displays (logo, hamburger menu)
Sidebar displays (3 analysis modes)
Main area shows empty state
Chatbot widget appears (bottom-right)
```

#### Step 2: User Selects Analysis Mode
```
User clicks on one of three modes:
- "Codebase Audit"
- "Code Snippet"
- "Live Website"
    ↓
AnalysisPanel updates to show relevant input
Sidebar highlights selected mode
```

#### Step 3: User Provides Input

**For Codebase Mode:**
```
User clicks "Select Project Folder"
    ↓
File picker opens
User selects project folder
    ↓
App filters files (removes .hidden, node_modules)
Shows file count
```

**For Code Snippet Mode:**
```
User sees text area
    ↓
User pastes code
    ↓
User clicks "Analyze Snippet"
```

**For URL Mode:**
```
User sees URL input field
    ↓
User enters website URL
    ↓
User clicks "Scan Live Site"
```

#### Step 4: Analysis Begins
```
isAnalyzing = true
error = null
progress = 0
    ↓
For each file/input:
  - Update currentFile
  - Call analyzeCode() with Gemini AI
  - Parse response
  - Update results
  - Increment progress
    ↓
isAnalyzing = false
Display final results
```

#### Step 5: Results Display

**For Single Analysis:**
```
Show health score card
    ↓
Display vulnerability cards
    ↓
Each card shows:
  - Severity badge
  - Title
  - Description
  - Location
  - Recommendation
```

**For Codebase Analysis:**
```
Show overall summary card with:
  - Overall health score
  - Total vulnerabilities
  - Total files scanned
    ↓
Show file-by-file breakdown
    ↓
User can expand each file to see vulnerabilities
```

#### Step 6: User Takes Action
```
User reads recommendations
    ↓
User can:
  - Ask chatbot for help
  - Copy recommendations
  - Fix issues in their code
  - Run analysis again
```

---

## 🔌 API Integration (Gemini AI)

### How Gemini AI is Used

```typescript
// 1. Initialize Gemini AI
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// 2. Create structured prompt
const prompt = `Analyze this code for security, performance, and architecture issues...`;

// 3. Define response schema (JSON structure)
const config = {
  responseMimeType: "application/json",
  responseSchema: {
    type: Type.OBJECT,
    properties: {
      vulnerabilities: [...],
      summary: Type.STRING,
      score: Type.NUMBER
    }
  }
};

// 4. Send request
const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: [{ text: prompt }],
  config
});

// 5. Parse and return results
return JSON.parse(response.text);
```

### Response Structure

```json
{
  "vulnerabilities": [
    {
      "id": "vuln-001",
      "title": "Hardcoded API Key",
      "description": "Found hardcoded API key in environment",
      "category": "Security",
      "severity": "Critical",
      "location": "src/config.ts:42",
      "recommendation": "Move to .env file and use process.env"
    }
  ],
  "summary": "Found 3 critical issues...",
  "score": 45
}
```

---

## 📊 Data Types & Interfaces

### Vulnerability
```typescript
interface Vulnerability {
  id: string;                    // Unique identifier
  title: string;                 // Issue title
  description: string;           // Detailed explanation
  category: VulnerabilityCategory; // Security/Performance/Architecture
  severity: Severity;            // Critical/High/Medium/Low
  location?: string;             // File and line reference
  recommendation: string;        // How to fix it
}
```

### Analysis Result
```typescript
interface AnalysisResult {
  vulnerabilities: Vulnerability[];  // List of issues found
  summary: string;                   // Overall summary
  score: number;                     // 0-100 health score
}
```

### File Analysis Result
```typescript
interface FileAnalysisResult {
  fileName: string;              // File name
  filePath: string;              // Full path
  result: AnalysisResult | null; // Analysis results
  status: 'pending' | 'analyzing' | 'completed' | 'error';
  error?: string;                // Error message if failed
}
```

### Codebase Analysis Result
```typescript
interface CodebaseAnalysisResult {
  files: FileAnalysisResult[];        // All files analyzed
  overallSummary: string;             // Summary of all files
  overallScore: number;               // Average score
  totalVulnerabilities: number;       // Total issues found
}
```

---

## 🎨 Component Details

### Navbar Component
- **Purpose**: Top navigation bar
- **Features**:
  - Logo and branding
  - Hamburger menu for mobile
  - Sticky positioning
- **Props**: `sidebarOpen`, `setSidebarOpen`

### Sidebar Component
- **Purpose**: Left navigation panel
- **Features**:
  - Three analysis mode buttons
  - API status indicator
  - Responsive collapse on mobile
- **Props**: `isOpen`, `activeMode`, `onModeChange`

### AnalysisPanel Component
- **Purpose**: Input controls for analysis
- **Features**:
  - Mode-specific input UI
  - Progress tracking
  - Error display
  - File upload handling
- **Props**: All input-related state and handlers

### ResultsPanel Component
- **Purpose**: Display analysis results
- **Features**:
  - Summary cards
  - Vulnerability cards
  - File breakdown
  - Expandable sections
- **Props**: `singleResult`, `codebaseResult`, `isAnalyzing`

### Chatbot Component
- **Purpose**: AI assistant widget
- **Features**:
  - Floating chat interface
  - Message history
  - Minimize/maximize
  - Typing indicators
- **Props**: None (self-contained)

### Footer Component
- **Purpose**: Bottom footer
- **Features**:
  - Product links
  - Resources
  - Legal information
  - Social media links
- **Props**: None (static content)

---

## 🔄 Codebase Analysis Flow (Detailed)

### Step-by-Step Process

```
1. User selects folder
   ↓
2. Browser file picker opens
   ↓
3. User selects project folder
   ↓
4. handleFolderSelect() triggered
   ↓
5. Filter files:
   - Remove hidden files (starting with .)
   - Remove node_modules
   - Keep only source files
   ↓
6. Create FileAnalysisResult array
   ↓
7. Initialize CodebaseAnalysisResult
   ↓
8. For each file (loop):
   a. Set currentFile name
   b. Update file status to "analyzing"
   c. Read file content
   d. Call analyzeCode(content)
   e. Parse Gemini response
   f. Update file status to "completed"
   g. Add results to file
   h. Update totalVulnerabilities
   i. Update overallScore (average)
   j. Increment progress
   ↓
9. After all files:
   a. Calculate final average score
   b. Create overall summary
   c. Set isAnalyzing = false
   ↓
10. Display results in ResultsPanel
```

### Progress Calculation
```typescript
progress = Math.round((completed / totalFiles) * 100);
// Example: 5 files completed out of 20 = 25%
```

### Score Calculation
```typescript
// During analysis
overallScore = Math.round(totalScore / (i + 1));

// After analysis
overallScore = Math.round(totalScore / files.length);
```

---

## 🎯 User Interactions

### Interaction 1: Mode Selection
```
User clicks mode button
    ↓
setMode(newMode)
    ↓
AnalysisPanel re-renders with new input UI
    ↓
ResultsPanel clears previous results
```

### Interaction 2: Input Submission
```
User enters data (code/URL/folder)
    ↓
User clicks analyze button
    ↓
Validation check
    ↓
setIsAnalyzing(true)
    ↓
Call analyzeCode() or handleFolderSelect()
    ↓
Update state with results
    ↓
setIsAnalyzing(false)
    ↓
ResultsPanel displays results
```

### Interaction 3: Error Handling
```
If validation fails:
  setError("Please enter valid input")
    ↓
If API fails:
  setError("Analysis failed. Please try again.")
    ↓
Error message displays in AnalysisPanel
    ↓
User can retry
```

### Interaction 4: Chatbot Interaction
```
User clicks chat bubble
    ↓
Chatbot opens
    ↓
User types message
    ↓
User presses Enter or clicks Send
    ↓
Message added to history
    ↓
Simulated bot response appears
    ↓
User can continue conversation
```

---

## 🚀 Performance Considerations

### Optimization Strategies

1. **File Filtering**
   - Removes unnecessary files before analysis
   - Reduces API calls and processing time

2. **Sequential Processing**
   - Analyzes files one at a time
   - Prevents API rate limiting
   - Allows real-time progress updates

3. **State Updates**
   - Only updates changed state
   - Prevents unnecessary re-renders

4. **Lazy Loading**
   - Components load on demand
   - Reduces initial bundle size

5. **Responsive Design**
   - Mobile-optimized layout
   - Reduces data transfer on mobile

---

## 🔒 Security Features

1. **Environment Variables**
   - API key stored in `.env.local`
   - Never exposed in code

2. **Input Validation**
   - Checks for empty inputs
   - Validates URLs

3. **Error Handling**
   - Graceful error messages
   - No sensitive data in errors

4. **File Filtering**
   - Prevents analysis of sensitive files
   - Excludes node_modules and hidden files

---

## 📱 Responsive Design

### Desktop (1024px+)
```
┌─────────────────────────────────────┐
│         NAVBAR                      │
├──────────┬──────────────────────────┤
│ SIDEBAR  │  ANALYSIS | RESULTS      │
│          │  (1 col)  | (2 cols)     │
│          │                          │
└──────────┴──────────────────────────┘
│         FOOTER                      │
└─────────────────────────────────────┘
```

### Tablet (768px-1024px)
```
┌─────────────────────────────────────┐
│    NAVBAR (hamburger menu)          │
├─────────────────────────────────────┤
│  ANALYSIS PANEL (full width)        │
├─────────────────────────────────────┤
│  RESULTS PANEL (full width)         │
├─────────────────────────────────────┤
│         FOOTER                      │
└─────────────────────────────────────┘
```

### Mobile (< 768px)
```
┌─────────────────────────────────────┐
│  NAVBAR (hamburger menu)            │
├─────────────────────────────────────┤
│  SIDEBAR (slides in from left)      │
├─────────────────────────────────────┤
│  ANALYSIS PANEL (stacked)           │
├─────────────────────────────────────┤
│  RESULTS PANEL (stacked)            │
├─────────────────────────────────────┤
│         FOOTER                      │
├─────────────────────────────────────┤
│    CHATBOT (floating button)        │
└─────────────────────────────────────┘
```

---

## 🎓 Technology Stack

### Frontend
- **React 19**: UI framework
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Motion**: Animations
- **Lucide React**: Icons

### Backend/API
- **Google Gemini AI**: Analysis engine
- **Vite**: Build tool

### State Management
- **React Hooks**: useState, useRef

### Data Flow
- **Props**: Component communication
- **State**: Local state management

---

## 📈 Scalability Path

### Current (MVP)
- Single-user application
- Client-side processing
- No backend required

### Phase 1: Authentication
- Add user login
- User profiles
- Save analysis history

### Phase 2: Backend
- Create API server
- Database for results
- User management

### Phase 3: Collaboration
- Team management
- Shared reports
- Audit trails

### Phase 4: Advanced
- Scheduled scans
- Webhooks
- Custom rules
- Integrations

---

## 🎯 Summary

**Sentinel AI** is a comprehensive security auditing tool that:

1. **Analyzes Code** using three different modes
2. **Detects Issues** across security, performance, and architecture
3. **Provides Recommendations** for fixing vulnerabilities
4. **Tracks Progress** in real-time
5. **Displays Results** in an intuitive, professional UI
6. **Assists Users** with an AI chatbot

The application is built with modern React practices, uses TypeScript for type safety, and integrates with Google's Gemini AI for intelligent code analysis.

---

**Status**: Production Ready ✅
**Version**: 1.0.0
