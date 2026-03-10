# Quick Start Guide - Sentinel AI

## 5-Minute Setup

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Get Gemini API Key
1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click "Create API Key"
3. Copy your API key

### Step 3: Set Environment Variable
```bash
# Create .env.local file
echo "VITE_GEMINI_API_KEY=your_api_key_here" > .env.local
```

### Step 4: Start Development Server
```bash
npm run dev
```

### Step 5: Open in Browser
Visit `http://localhost:3000`

---

## Using the App

### Analyze a Code Snippet
1. Select **"Code Snippet"** from the sidebar
2. Paste your code in the text area
3. Click **"Analyze Snippet"**
4. View results on the right panel

### Scan Your Project
1. Select **"Entire Codebase"** from the sidebar
2. Click **"Select Project Folder"**
3. Choose your project directory
4. Wait for analysis to complete
5. Review file-by-file results

### Scan a Live Website
1. Select **"Live Website"** from the sidebar
2. Enter your website URL
3. Click **"Scan Live Site"**
4. View security findings

### Get Help
- Click the **chat bubble** in bottom-right corner
- Ask questions about vulnerabilities
- Get recommendations

---

## Key Features

| Feature | Location | How to Use |
|---------|----------|-----------|
| Analysis Modes | Left Sidebar | Click to switch between modes |
| Results | Right Panel | View vulnerabilities and scores |
| Chatbot | Bottom-Right | Click bubble to open |
| Settings | Top-Right Menu | Customize preferences |
| Reports | Sidebar Tools | View analysis history |

---

## Understanding Results

### Health Score
- **90-100**: Excellent security posture
- **70-89**: Good, minor issues to address
- **50-69**: Fair, several issues found
- **Below 50**: Critical issues need attention

### Severity Levels
- 🔴 **Critical**: Immediate action required
- 🟠 **High**: Should be fixed soon
- 🟡 **Medium**: Address in next sprint
- 🟢 **Low**: Nice to have improvements

### Recommendations
Each vulnerability includes:
- What the issue is
- Why it matters
- How to fix it

---

## Common Tasks

### Change Analysis Mode
1. Click mode button in sidebar
2. Or use top navigation menu

### View Detailed Results
1. Click on a file in results
2. Expand to see all vulnerabilities
3. Read recommendations

### Export Results
- Results are displayed in browser
- Use browser's print function to save as PDF
- Copy text for sharing

### Clear Results
- Select a new analysis mode
- Results automatically clear

---

## Troubleshooting

### "API Key Error"
- Check `.env.local` file exists
- Verify API key is correct
- Ensure key has Gemini API access

### "Analysis Failed"
- Check internet connection
- Verify API key is valid
- Try with smaller code sample

### "Slow Performance"
- Close other browser tabs
- Clear browser cache
- Try smaller project

### "Mobile Layout Issues"
- Rotate device to landscape
- Use desktop for large projects
- Sidebar collapses on mobile

---

## Tips & Tricks

### Pro Tips
1. **Start Small**: Test with a single file first
2. **Read Recommendations**: They're actionable
3. **Use Chatbot**: Ask for clarification
4. **Check Severity**: Focus on Critical first
5. **Regular Scans**: Run weekly for best results

### Keyboard Shortcuts
- `Enter` in text area: Analyze (when ready)
- `Esc`: Close chatbot
- `Tab`: Navigate between elements

### Best Practices
- Analyze before deployment
- Fix Critical issues first
- Review recommendations carefully
- Use for code reviews
- Share results with team

---

## Next Steps

### Learn More
- Read [README.md](README.md) for full documentation
- Check [FEATURES.md](FEATURES.md) for detailed features
- See [DEPLOYMENT.md](DEPLOYMENT.md) for production setup

### Get Help
- Check browser console for errors
- Review error messages carefully
- Try the chatbot for assistance

### Provide Feedback
- Report bugs on GitHub
- Suggest features
- Share your experience

---

## System Requirements

- **Node.js**: 18 or higher
- **npm**: 9 or higher
- **Browser**: Modern browser (Chrome, Firefox, Safari, Edge)
- **Internet**: Required for API calls

---

## File Structure

```
sentinel-ai/
├── src/
│   ├── components/        # UI components
│   ├── services/          # API services
│   ├── App.tsx            # Main app
│   └── types.ts           # TypeScript types
├── public/                # Static files
├── .env.local             # Environment variables
├── package.json           # Dependencies
└── README.md              # Full documentation
```

---

## Support

- **Documentation**: See README.md
- **Issues**: Check GitHub issues
- **Questions**: Use the chatbot
- **Feedback**: Open an issue

---

**Ready to start?** Run `npm run dev` and visit `http://localhost:3000`

Happy analyzing! 🚀
