import React, { useState } from 'react';
import { Settings, X } from 'lucide-react';
import { hybridAnalysisService } from '../services/hybridAnalysisService';

interface AnalysisSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AnalysisSettings({ isOpen, onClose }: AnalysisSettingsProps) {
  const [useML, setUseML] = useState(true);
  const [useGemini, setUseGemini] = useState(true);
  const [useCache, setUseCache] = useState(true);
  const [mlThreshold, setMlThreshold] = useState(75);

  const handleSave = () => {
    hybridAnalysisService.updateConfig({
      useML,
      useGemini,
      useCache,
      mlThreshold,
    });
    onClose();
  };

  const stats = hybridAnalysisService.getStats();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Analysis Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* ML Analysis Toggle */}
          <div className="space-y-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={useML}
                onChange={(e) => setUseML(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm font-medium text-gray-700">Use Local ML Analysis</span>
            </label>
            <p className="text-xs text-gray-500 ml-7">
              Fast pattern detection without using Gemini tokens
            </p>
          </div>

          {/* Gemini Toggle */}
          <div className="space-y-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={useGemini}
                onChange={(e) => setUseGemini(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm font-medium text-gray-700">Use Gemini AI</span>
            </label>
            <p className="text-xs text-gray-500 ml-7">
              Deep analysis for complex issues (uses tokens)
            </p>
          </div>

          {/* Cache Toggle */}
          <div className="space-y-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={useCache}
                onChange={(e) => setUseCache(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded"
              />
              <span className="text-sm font-medium text-gray-700">Enable Caching</span>
            </label>
            <p className="text-xs text-gray-500 ml-7">
              Reuse previous analysis results (24-hour cache)
            </p>
          </div>

          {/* ML Threshold Slider */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              ML Confidence Threshold: {mlThreshold}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={mlThreshold}
              onChange={(e) => setMlThreshold(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-xs text-gray-500">
              If ML score is above this, skip Gemini analysis
            </p>
          </div>

          {/* Stats */}
          <div className="bg-blue-50 rounded-lg p-4 space-y-2">
            <h3 className="text-sm font-semibold text-gray-900">Analysis Statistics</h3>
            <div className="text-xs text-gray-600 space-y-1">
              <p>Total Analyses: {stats.totalAnalyses}</p>
              <p>ML Only: {stats.mlOnly}</p>
              <p>Hybrid: {stats.hybrid}</p>
              <p>Cached: {stats.cached}</p>
              <p className="text-green-600 font-medium">
                Tokens Saved: ~{stats.tokensSaved.toLocaleString()}
              </p>
              <p className="text-green-600 font-medium">{stats.efficiency}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
          >
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
}
