"use client";

import React, { useState } from 'react';
import { archivedSites } from '@/data/sites';
import SiteCard from '@/components/SiteCard';

/**
 * Archive viewer main page component.
 * Displays all archived websites and provides preview interactions.
 *
 * @returns Rendered main page.
 */
export default function ArchiveViewer() {
  // The currently selected website URL for fullscreen preview; null means none selected.
  const [selectedSite, setSelectedSite] = useState<string | null>(null);

  /**
   * Handles closing the fullscreen preview modal.
   */
  const closePreview = () => {
    setSelectedSite(null);
  };

  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col font-sans relative overflow-hidden">
      
      {/* Animated gradient light effects (visible through glassmorphism layers with Apple-like soft tones) */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-cyan-200/40 blur-[120px] animate-blob" />
        <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-purple-200/40 blur-[120px] animate-blob animation-delay-2000" />
        <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[50%] rounded-full bg-pink-200/40 blur-[120px] animate-blob animation-delay-4000" />
      </div>

      {/* Top navigation bar with Apple-style blur */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-[40px] bg-white/60 border-b border-white/40 transition-all shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight text-[var(--foreground)]">
            JJApps Archive
          </h1>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-[var(--secondary-text)]">
              Archived Sites
            </span>
            <span className="bg-[var(--foreground)] text-[var(--background)] text-xs font-bold px-2 py-0.5 rounded-full">
              {archivedSites.length}
            </span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-12 space-y-12 relative z-10">
        <div className="text-center space-y-4 max-w-2xl mx-auto py-12">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tighter">
            Explore Website Archives
          </h2>
          <p className="text-lg text-[var(--secondary-text)]">
            Browse and revisit all your archived websites. Crafted with an Apple-inspired visual language from <a href='https://skills.sh/google-labs-code/stitch-skills/design-md'>DESIGN.md</a> so every archive feels like a polished artifact.
          </p>
        </div>

        {/* Responsive card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {archivedSites.map((site, index) => (
            <div key={site.id} onClick={() => setSelectedSite(site.url)}>
              <SiteCard site={site} index={index} />
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-[var(--secondary-text)] border-t border-[var(--border)]">
        <p>© {new Date().getFullYear()} JJApps Archive Viewer. All rights reserved.</p>
      </footer>

      {/* Fullscreen website preview modal */}
      {selectedSite && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4 md:p-8 animate-in fade-in duration-300">
          <div className="relative w-full h-full max-w-[1440px] bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col">
            {/* Modal top control bar */}
            <div className="h-12 bg-gray-100 border-b border-gray-200 flex items-center justify-between px-4 shrink-0">
              <div className="flex space-x-2">
                <button 
                  onClick={closePreview}
                  className="w-3.5 h-3.5 rounded-full bg-red-500 hover:bg-red-600 focus:outline-none flex items-center justify-center group"
                >
                  <svg className="w-2 h-2 text-red-900 opacity-0 group-hover:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <div className="w-3.5 h-3.5 rounded-full bg-yellow-400" />
                <div className="w-3.5 h-3.5 rounded-full bg-green-500" />
              </div>
              <div className="text-sm font-medium text-gray-500 px-4 py-1 bg-white rounded-md border border-gray-200 shadow-sm truncate max-w-sm">
                {selectedSite}
              </div>
              <div className="w-16" /> {/* Spacer to keep the center area visually balanced */}
            </div>
            
            {/* Full iframe render */}
            <iframe 
              src={selectedSite} 
              className="flex-1 w-full h-full border-none bg-white"
              title="Site Preview"
              sandbox="allow-scripts allow-same-origin allow-popups"
            />
          </div>
        </div>
      )}
    </div>
  );
}
