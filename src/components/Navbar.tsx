import React, { useState } from 'react';
import { Shield, Menu, X, Settings } from 'lucide-react';
import { AnalysisSettings } from './AnalysisSettings';

interface NavbarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export function Navbar({ sidebarOpen, setSidebarOpen }: NavbarProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            {/* Left: Logo & Brand */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center shadow-md">
                  <Shield className="text-white w-5 h-5" />
                </div>
                <div>
                  <h1 className="text-lg font-bold text-gray-900">Sentinel AI</h1>
                  <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider hidden sm:block">Security Auditor</p>
                </div>
              </div>
            </div>

            {/* Right: Settings Button */}
            <button
              onClick={() => setSettingsOpen(true)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 hover:text-gray-900"
              title="Analysis Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      {/* Settings Modal */}
      <AnalysisSettings isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}
