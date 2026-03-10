import React, { useState, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';
import { AnalysisPanel } from './components/AnalysisPanel';
import { ResultsPanel } from './components/ResultsPanel';
import { hybridAnalysisService } from './services/hybridAnalysisService';
import { AnalysisResult, CodebaseAnalysisResult, FileAnalysisResult } from './types';

type AnalysisMode = 'SINGLE' | 'CODEBASE' | 'URL';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mode, setMode] = useState<AnalysisMode>('SINGLE');
  const [url, setUrl] = useState('');
  const [singleCode, setSingleCode] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [codebaseResult, setCodebaseResult] = useState<CodebaseAnalysisResult | null>(null);
  const [singleResult, setSingleResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [currentFile, setCurrentFile] = useState<string | null>(null);

  const folderInputRef = useRef<HTMLInputElement>(null);

  const handleFolderSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsAnalyzing(true);
    setError(null);
    setSingleResult(null);

    const fileList: FileAnalysisResult[] = (Array.from(files) as File[])
      .filter((f) => !f.name.startsWith('.') && !f.webkitRelativePath.includes('node_modules'))
      .map((f) => ({
        fileName: f.name,
        filePath: f.webkitRelativePath || f.name,
        result: null,
        status: 'pending' as const,
      }));

    if (fileList.length === 0) {
      setError('No valid source files found in the selected folder.');
      setIsAnalyzing(false);
      return;
    }

    const initialResult: CodebaseAnalysisResult = {
      files: fileList,
      overallSummary: 'Analysis in progress...',
      overallScore: 0,
      totalVulnerabilities: 0,
    };
    setCodebaseResult(initialResult);

    let completed = 0;
    let totalVulns = 0;
    let totalScore = 0;

    for (let i = 0; i < fileList.length; i++) {
      const file = (files as unknown as File[])[i];
      setCurrentFile(file.name);

      setCodebaseResult((prev) => {
        if (!prev) return null;
        const newFiles = [...prev.files];
        newFiles[i].status = 'analyzing';
        return { ...prev, files: newFiles };
      });

      try {
        const content = await file.text();
        const analysis = await hybridAnalysisService.analyze(content, false);

        totalVulns += analysis.vulnerabilities.length;
        totalScore += analysis.score;

        setCodebaseResult((prev) => {
          if (!prev) return null;
          const newFiles = [...prev.files];
          newFiles[i].status = 'completed';
          newFiles[i].result = analysis;
          return {
            ...prev,
            files: newFiles,
            totalVulnerabilities: totalVulns,
            overallScore: Math.round(totalScore / (i + 1)),
          };
        });
      } catch (err) {
        console.error(`Error analyzing ${file.name}:`, err);
        setCodebaseResult((prev) => {
          if (!prev) return null;
          const newFiles = [...prev.files];
          newFiles[i].status = 'error';
          newFiles[i].error = 'Failed to analyze file';
          return { ...prev, files: newFiles };
        });
      }

      completed++;
      setProgress(Math.round((completed / fileList.length) * 100));
    }

    setCodebaseResult((prev) => {
      if (!prev) return null;
      const avgScore = Math.round(totalScore / prev.files.length);
      return {
        ...prev,
        overallScore: avgScore,
        totalVulnerabilities: totalVulns,
        overallSummary: `Codebase analysis complete. Detected ${totalVulns} potential issues across ${prev.files.length} files.`,
      };
    });

    setIsAnalyzing(false);
    setCurrentFile(null);
  };

  const handleSingleAnalyze = async () => {
    if (mode === 'URL' && !url.trim()) return;
    if (mode === 'SINGLE' && !singleCode.trim()) return;

    setIsAnalyzing(true);
    setError(null);
    setCodebaseResult(null);

    try {
      const content = mode === 'URL' ? url : singleCode;
      const data = await hybridAnalysisService.analyze(content, mode === 'URL');
      setSingleResult(data);
    } catch (err: any) {
      setError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          activeMode={mode}
          onModeChange={(newMode) => {
            setMode(newMode as AnalysisMode);
            setSidebarOpen(false);
          }}
        />

        {/* Main Area */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Panel - Analysis Controls */}
              <div className="lg:col-span-1">
                <AnalysisPanel
                  mode={mode}
                  url={url}
                  singleCode={singleCode}
                  isAnalyzing={isAnalyzing}
                  progress={progress}
                  currentFile={currentFile}
                  error={error}
                  onModeChange={setMode}
                  onUrlChange={setUrl}
                  onCodeChange={setSingleCode}
                  onFolderSelect={handleFolderSelect}
                  onAnalyze={handleSingleAnalyze}
                  folderInputRef={folderInputRef}
                />
              </div>

              {/* Right Panel - Results */}
              <div className="lg:col-span-2">
                <ResultsPanel
                  singleResult={singleResult}
                  codebaseResult={codebaseResult}
                  isAnalyzing={isAnalyzing}
                />
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer />

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
}
