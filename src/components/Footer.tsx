import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SA</span>
              </div>
              <span className="font-bold text-gray-900">Sentinel AI</span>
            </div>
            <p className="text-sm text-gray-600">Enterprise-grade security auditing powered by AI.</p>
          </div>

          {/* Product */}
          <div className="space-y-4">
            <h4 className="font-bold text-gray-900 text-sm">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">Features</a></li>
              <li><a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">Pricing</a></li>
              <li><a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">Security</a></li>
              <li><a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">Roadmap</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h4 className="font-bold text-gray-900 text-sm">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">Documentation</a></li>
              <li><a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">API Reference</a></li>
              <li><a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">Support</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="font-bold text-gray-900 text-sm">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">Privacy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">Terms</a></li>
              <li><a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">Cookies</a></li>
              <li><a href="#" className="text-gray-600 hover:text-emerald-600 transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-200 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-600">
            © {currentYear} Sentinel AI. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 hover:text-emerald-600">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 hover:text-emerald-600">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 hover:text-emerald-600">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="#" className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 hover:text-emerald-600">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
