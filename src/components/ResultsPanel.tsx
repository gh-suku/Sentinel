import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  Code,
  ChevronDown,
  BarChart3,
  Shield,
} from 'lucide-react';
import { AnalysisResult, CodebaseAnalysisResult, FileAnalysisResult, Vulnerability, Severity } from '../types';

interface ResultsPanelProps {
  singleResult: AnalysisResult | null;
  codebaseResult: CodebaseAnalysisResult | null;
  isAnalyzing: boolean;
}

const getSeverityColor = (severity: Severity) => {
  switch (severity) {
    case Severity.CRITICAL:
      return 'bg-red-50 text-red-700 border-red-200';
    case Severity.HIGH:
      return 'bg-orange-50 text-orange-700 border-orange-200';
    case Severity.MEDIUM:
      return 'bg-yellow-50 text-yellow-700 border-yellow-200';
    case Severity.LOW:
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    default:
      return 'bg-gray-50 text-gray-700 border-gray-200';
  }
};

function VulnerabilityCard({ vulnerability }: { vulnerability: Vulnerability; key?: string | number }) {
  return (
    <div className={`border rounded-lg p-4 space-y-3 ${getSeverityColor(vulnerability.severity)}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-1 bg-white/50 rounded">
              {vulnerability.severity}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider px-2 py-1 bg-white/50 rounded">
              {vulnerability.category}
            </span>
          </div>
          <h4 className="font-bold text-sm mb-2">{vulnerability.title}</h4>
          <p className="text-sm leading-relaxed">{vulnerability.description}</p>
        </div>
      </div>

      {vulnerability.location && (
        <div className="flex items-center gap-2 p-2 bg-white/50 rounded font-mono text-xs">
          <Code className="w-4 h-4 opacity-50" />
          <span className="opacity-75">{vulnerability.location}</span>
        </div>
      )}

      <div className="p-3 bg-white/50 rounded border border-white/50">
        <p className="text-xs font-bold uppercase tracking-wider mb-1 opacity-75">Recommendation</p>
        <p className="text-sm font-medium">{vulnerability.recommendation}</p>
      </div>
    </div>
  );
}

function FileResultItem({ file }: { file: FileAnalysisResult; key?: string | number }) {
  const [isOpen, setIsOpen] = useState(false);
  const vulnCount = file.result?.vulnerabilities.length || 0;

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <button
        onClick={() => vulnCount > 0 && setIsOpen(!isOpen)}
        className={`w-full p-4 flex items-center justify-between text-left ${
          vulnCount > 0 ? 'hover:bg-gray-50 cursor-pointer' : 'cursor-default'
        }`}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div
            className={`p-2 rounded-lg flex-shrink-0 ${
              vulnCount > 0 ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
            }`}
          >
            {vulnCount > 0 ? (
              <AlertTriangle className="w-4 h-4" />
            ) : (
              <CheckCircle2 className="w-4 h-4" />
            )}
          </div>
          <div className="min-w-0">
            <p className="font-bold text-sm text-gray-900 font-mono truncate">{file.fileName}</p>
            <p className="text-xs text-gray-500 font-mono truncate">{file.filePath}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 flex-shrink-0">
          <div className="text-right">
            <p className={`text-xs font-bold ${vulnCount > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
              {vulnCount > 0 ? `${vulnCount} Issues` : 'Secure'}
            </p>
          </div>
          {vulnCount > 0 && (
            <ChevronDown
              className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            />
          )}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && file.result && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-gray-200 bg-gray-50 p-4 space-y-3"
          >
            {file.result.vulnerabilities.map((vuln, idx) => (
              <VulnerabilityCard key={`vuln-${idx}`} vulnerability={vuln} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ResultsPanel({ singleResult, codebaseResult, isAnalyzing }: ResultsPanelProps) {
  return (
    <div className="space-y-6">
      <AnimatePresence mode="wait">
        {codebaseResult ? (
          <motion.div
            key="codebase"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Summary Card */}
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 text-white rounded-xl p-6 shadow-lg">
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">
                    {isAnalyzing ? 'Analyzing Codebase...' : 'Audit Complete'}
                  </h2>
                  <p className="text-emerald-100 text-sm leading-relaxed">
                    {isAnalyzing
                      ? `Scanning project files. Currently detected ${codebaseResult.totalVulnerabilities} potential issues.`
                      : codebaseResult.overallSummary}
                  </p>
                </div>
                <div className="flex-shrink-0 text-center">
                  <div className="text-4xl font-bold mb-1">{codebaseResult.overallScore}</div>
                  <p className="text-xs font-bold text-emerald-100 uppercase tracking-wider">Health Score</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mt-4 pt-4 border-t border-emerald-500/30">
                <div className="flex items-center gap-2 text-sm font-bold">
                  <AlertTriangle className="w-4 h-4" />
                  {codebaseResult.totalVulnerabilities} Issues
                </div>
                <div className="flex items-center gap-2 text-sm font-bold">
                  <Shield className="w-4 h-4" />
                  {codebaseResult.files.length} Files
                </div>
              </div>
            </div>

            {/* Files List */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-gray-900">File Analysis</h3>
              <div className="space-y-2">
                {codebaseResult.files
                  .filter((f) => f.status === 'completed' || f.status === 'error')
                  .map((file, idx) => (
                    <FileResultItem key={`file-${idx}`} file={file} />
                  ))}
              </div>
            </div>
          </motion.div>
        ) : singleResult ? (
          <motion.div
            key="single"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Summary Card */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 w-20 h-20 bg-emerald-600 rounded-lg flex flex-col items-center justify-center text-white shadow-md">
                  <span className="text-3xl font-bold">{singleResult.score}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider">Score</span>
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Analysis Summary</h2>
                  <p className="text-sm text-gray-600 leading-relaxed">{singleResult.summary}</p>
                </div>
              </div>
            </div>

            {/* Vulnerabilities */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-gray-900">
                Found {singleResult.vulnerabilities.length} Issue{singleResult.vulnerabilities.length !== 1 ? 's' : ''}
              </h3>
              <div className="space-y-3">
                {singleResult.vulnerabilities.map((vuln, idx) => (
                  <VulnerabilityCard key={`vuln-${idx}`} vulnerability={vuln} />
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="h-96 flex flex-col items-center justify-center text-center border-2 border-dashed border-gray-200 rounded-xl bg-gray-50"
          >
            <div className="w-16 h-16 bg-white border border-gray-200 rounded-full flex items-center justify-center mb-4 shadow-sm">
              <BarChart3 className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-lg font-bold text-gray-900">No Analysis Yet</h3>
            <p className="text-sm text-gray-500 mt-2">Select an analysis mode and start scanning</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
