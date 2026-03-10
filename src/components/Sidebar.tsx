import React from 'react';
import { 
  FileCode, 
  FolderOpen, 
  Globe, 
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  activeMode: string;
  onModeChange: (mode: string) => void;
}

export function Sidebar({ isOpen, activeMode, onModeChange }: SidebarProps) {
  const menuItems = [
    { id: 'CODEBASE', icon: FolderOpen, label: 'Codebase Audit', desc: 'Scan entire project' },
    { id: 'SINGLE', icon: FileCode, label: 'Code Snippet', desc: 'Analyze single file' },
    { id: 'URL', icon: Globe, label: 'Live Website', desc: 'Scan deployed app' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={() => {}}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 w-64 bg-white border-r border-gray-200 
        transform transition-transform duration-300 z-40 lg:z-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        flex flex-col
      `}>
        {/* Top Section */}
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Analysis Modes */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider px-2">Analysis Modes</h3>
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onModeChange(item.id)}
                className={`w-full flex items-start gap-3 p-3 rounded-lg transition-all text-left ${
                  activeMode === item.id
                    ? 'bg-emerald-50 border border-emerald-200'
                    : 'hover:bg-gray-50 border border-transparent'
                }`}
              >
                <item.icon className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                  activeMode === item.id ? 'text-emerald-600' : 'text-gray-400'
                }`} />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-bold ${
                    activeMode === item.id ? 'text-emerald-900' : 'text-gray-900'
                  }`}>{item.label}</p>
                  <p className="text-[11px] text-gray-500 font-medium">{item.desc}</p>
                </div>
                {activeMode === item.id && (
                  <ChevronRight className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 p-4">
          <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200">
            <p className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider mb-1">API Status</p>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-xs font-bold text-emerald-900">Connected</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
