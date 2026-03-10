# Sentinel AI - Enterprise Security Auditor

A professional, production-ready security auditing application powered by Google's Gemini AI. Analyze code for vulnerabilities, performance issues, and architectural concerns with an intuitive, responsive interface.

## Features

### Core Functionality
- **Codebase Analysis**: Scan entire project folders for comprehensive security audits
- **Code Snippet Analysis**: Audit specific code blocks or files
- **Live Website Scanning**: Analyze deployed applications via URL
- **Real-time Progress Tracking**: Monitor analysis progress with detailed file-by-file breakdown
- **Comprehensive Reporting**: Detailed vulnerability reports with severity levels and recommendations

### Professional UI/UX
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile
- **Modern Navigation**: Sticky navbar with quick access to key features
- **Intuitive Sidebar**: Easy navigation between analysis modes and tools
- **AI Chatbot**: Built-in assistant for help and guidance
- **Professional Footer**: Complete with links and social media integration
- **Smooth Animations**: Motion-based transitions for polished user experience

### Security Analysis Scope
- **Security Vulnerabilities**: Detect secrets, API keys, authentication issues
- **Performance Bottlenecks**: Identify SQL issues, inefficient loops, memory leaks
- **Architecture Best Practices**: Evaluate scalability and design patterns

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4 with custom theme
- **Animations**: Motion (Framer Motion alternative)
- **Icons**: Lucide React
- **AI Engine**: Google Gemini 3.1 Pro
- **Build Tool**: Vite
- **Package Manager**: npm

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Top navigation bar
│   ├── Sidebar.tsx         # Left sidebar navigation
│   ├── Footer.tsx          # Footer with links
│   ├── Chatbot.tsx         # AI assistant widget
│   ├── AnalysisPanel.tsx   # Analysis controls
│   ├── ResultsPanel.tsx    # Results display
│   └── index.ts            # Component exports
├── services/
│   └── geminiService.ts    # Gemini API integration
├── types.ts                # TypeScript interfaces
├── App.tsx                 # Main app component
├── main.tsx                # Entry point
└── index.css               # Global styles
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Gemini API key

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file with your Gemini API key:
   ```
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server on port 3000
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run TypeScript type checking
- `npm run clean` - Remove dist folder

## Usage

### Analyzing Code

1. **Select Analysis Mode**:
   - **Codebase**: Upload entire project folder
   - **Code Snippet**: Paste code directly
   - **Live Website**: Enter deployed app URL

2. **Start Analysis**: Click the analyze button

3. **Review Results**:
   - View overall health score
   - Examine file-by-file breakdown
   - Read detailed vulnerability reports
   - Get actionable recommendations

### Using the Chatbot

Click the chat bubble in the bottom-right corner to:
- Ask questions about vulnerabilities
- Get help with recommendations
- Learn about security best practices

## Features Breakdown

### Navbar
- Brand logo and name
- Notification bell
- Settings and user menu
- API status indicator

### Sidebar
- Quick access to analysis modes
- Tools menu (Reports, Recent, Settings, Help)
- API connection status
- Logout option

### Analysis Panel
- Mode selection with descriptions
- Input fields for each mode
- Progress tracking for codebase analysis
- Error handling and validation
- Audit scope information

### Results Panel
- Overall health score and summary
- File-by-file analysis results
- Detailed vulnerability cards with:
  - Severity levels (Critical, High, Medium, Low)
  - Category classification
  - Location information
  - Actionable recommendations

### Footer
- Product links
- Resources and documentation
- Legal information
- Social media links

### Chatbot
- Minimizable chat interface
- Message history
- Real-time responses
- Typing indicators

## Customization

### Colors
Edit the theme in `src/index.css`:
```css
--color-brand-primary: #10b981; /* Emerald 500 */
--color-brand-dark: #064e3b;    /* Emerald 900 */
```

### Styling
Tailwind CSS classes are used throughout. Modify `tailwind.config.js` for global style changes.

### Components
All components are modular and can be easily customized or extended.

## Performance Optimizations

- Code splitting with Vite
- Lazy loading of components
- Optimized animations with Motion
- Efficient state management
- Responsive image handling

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Security

- Environment variables for sensitive data
- No hardcoded API keys
- Secure API communication
- Input validation and sanitization

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues, questions, or suggestions, please open an issue on GitHub or contact support.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
