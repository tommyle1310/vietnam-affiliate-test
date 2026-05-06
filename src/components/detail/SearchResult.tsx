"use client";

import { useAppStore } from "@/store/useAppStore";

export function SearchResult() {
  const searchQuery = useAppStore((state) => state.searchQuery);

  return (
    <div className="bg-white min-h-[60vh] py-10">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="max-w-xl">
          {/* Search query display box – mirrors the template result area */}
          <div className="border border-slate-300 px-4 py-2.5 mb-6 bg-white">
            <span className="text-sm text-slate-700">
              {searchQuery || (
                <span className="text-slate-400 italic">No search query entered</span>
              )}
            </span>
          </div>

          {/* Textarea */}
          <textarea
            id="search-result-textarea"
            defaultValue={searchQuery}
            className="w-full min-h-[300px] border border-slate-300 px-4 py-3 text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-brand-purple resize-y"
            placeholder="Your search query will appear here…"
            aria-label="Search result content"
          />
        </div>
      </div>
    </div>
  );
}

