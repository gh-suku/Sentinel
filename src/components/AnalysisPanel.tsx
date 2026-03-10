import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FolderOpen,
  FileCode,
  Globe,
  Loader2,
  AlertTriangle,
  Search,
} from 'lucide-react';

interface AnalysisPanelProps {
  mode: 'SINGLE' | 'CODEBASE' | 'URL';
  url: string;
  singleCode: string;
  isAnalyzing: boolean;
  progress: number;
  currentFile: string | null;
  error: string | null;
  onModeChange: (mode: 'SINGLE' | 'CODEBASE' | 'URL') => void;
  onUrlChange: (url: string) => void;
  onCodeChange: (code: string) => void;
  onFolderSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAnalyze: () => void;
  folderInputRef: React.RefObject<HTMLInputElement>;
}

export function AnalysisPanel({
  mode,
  url,
  singleCode,
  isAnalyzing,
  progress,
  currentFile,
  error,
  onModeChange,
  onUrlChange,
  onCodeChange,
  onFolderSelect,
  onAnalyze,
  folderInputRef,
}: AnalysisPanelProps) {
  return (
    <div className="space-y-6">
      {/* Mode Selection */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Analysis Mode</h2>
        <div className="grid grid-cols-1 gap-3">
          {[
            { id: 'CODEBASE', icon: FolderOpen, label: 'Entire Codebase', desc: 'Scan a local folder' },
            { id: 'SINGLE', icon: FileCode, label: 'Code Snippet', desc: 'Audit specific code' },
            { id: 'URL', icon: Globe, label: 'Live Website', desc: 'Scan deployed app' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onModeChange(item.id as 'SINGLE' | 'CODEBASE' | 'URL')}
              className={`flex items-start gap-4 p-4 rounded-lg border-2 transition-all text-left ${
                mode === item.id
                  ? 'border-emerald-600 bg-emerald-50'
                  : 'border-gray-200 hover:border-emerald-200 bg-white'
              }`}
            >
              <div
                className={`p-2 rounded-lg ${
                  mode === item.id ? 'bg-emerald-600 text-white' : 'bg-gray-100 text-gray-400'
                }`}
              >
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <p className={`font-bold text-sm ${mode === item.id ? 'text-emerald-900' : 'text-gray-900'}`}>
                  {item.label}
                </p>
                <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Input Section */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-4">
        <AnimatePresence mode="wait">
          {mode === 'CODEBASE' && (
            <motion.div
              key="codebase"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <input
                type="file"
                ref={folderInputRef}
                onChange={onFolderSelect}
                // @ts-ignore
                webkitdirectory=""
                directory=""
                multiple
                className="hidden"
              />
              <button
                onClick={() => folderInputRef.current?.click()}
                disabled={isAnalyzing}
                className="w-full px-4 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                <FolderOpen className="w-5 h-5" />
                Select Project Folder
              </button>
              <p className="text-xs text-center text-gray-500">Supports React, Node.js, Python, and more</p>
            </motion.div>
          )}

          {mode === 'SINGLE' && (
            <motion.div
              key="single"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <textarea
                value={singleCode}
                onChange={(e) => onCodeChange(e.target.value)}
                placeholder="Paste your code snippet here..."
                className="w-full h-48 p-4 bg-gray-50 border border-gray-200 rounded-lg font-mono text-xs focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all resize-none"
              />
              <button
                onClick={onAnalyze}
                disabled={isAnalyzing || !singleCode.trim()}
                className="w-full px-4 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {isAnalyzing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                Analyze Snippet
              </button>
            </motion.div>
          )}

          {mode === 'URL' && (
            <motion.div
              key="url"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-4"
            >
              <input
                type="url"
                value={url}
                onChange={(e) => onUrlChange(e.target.value)}
                placeholder="https://your-app.com"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
              />
              <button
                onClick={onAnalyze}
                disabled={isAnalyzing || !url.trim()}
                className="w-full px-4 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-300 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
              >
                {isAnalyzing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
                Scan Live Site
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress Bar */}
        {isAnalyzing && mode === 'CODEBASE' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3"
          >
            <div className="flex justify-between items-center">
              <p className="text-sm font-bold text-gray-900">Analyzing...</p>
              <p className="text-sm font-bold text-emerald-600">{progress}%</p>
            </div>
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-emerald-600"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
            {currentFile && (
              <p className="text-xs text-gray-500 font-mono truncate">Current: {currentFile}</p>
            )}
          </motion.div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3"
        >
          <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700 font-medium">{error}</p>
        </motion.div>
      )}

      {/* Info Card */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
        <h3 className="text-xs font-bold text-emerald-900 uppercase tracking-wider mb-3">Audit Scope</h3>
        <div className="space-y-2 text-xs text-emerald-800">
          <p>✓ Security vulnerabilities & secrets</p>
          <p>✓ Performance bottlenecks</p>
          <p>✓ Architecture best practices</p>
        </div>
      </div>
    </div>
  );
}
