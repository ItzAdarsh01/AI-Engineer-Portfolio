"use client";

import { useState } from "react";

interface SafariWindowProps {
  onClose?: () => void;
}

const FAVORITES = [
  { label: "GitHub", url: "https://github.com/ItzAdarsh01", color: "bg-neutral-900", icon: "⌘" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/adarsh-kasaudhan-748b93284", color: "bg-[#0A66C2]", icon: "in" },
  { label: "Portfolio", url: "https://adarsh-kasaudhan.netlify.app", color: "bg-indigo-600", icon: "AK" },
  { label: "Email", url: "mailto:adarsh171101@gmail.com", color: "bg-emerald-600", icon: "@" },
];

export default function SafariWindow({ onClose }: SafariWindowProps) {
  const [urlInput, setUrlInput] = useState("");
  const [iframeUrl, setIframeUrl] = useState("");
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [dotsHovered, setDotsHovered] = useState(false);

  const openUrl = (url: string) => {
    if (url.startsWith("mailto:")) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }

    setIframeUrl(url);
    setUrlInput(url);
  };

  const handleUrlSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = urlInput.trim();
    if (!query) return;

    const url = /^https?:\/\//i.test(query) ? query : `https://${query}`;
    openUrl(url);
  };

  if (isMinimized) {
    return (
      <button
        onClick={() => setIsMinimized(false)}
        className="flex items-center gap-2 rounded-lg border border-white/10 bg-neutral-800 px-4 py-2 text-xs text-white/60 shadow-lg hover:bg-neutral-700"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#FEBC2E]" />
        Safari — click to restore
      </button>
    );
  }

  return (
    <div
      className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#1c1c1e] shadow-2xl"
      style={{
        width: isMaximized ? "min(100%, 1000px)" : 780,
        height: isMaximized ? "calc(100vh - 100px)" : 500,
        fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif",
      }}
    >
      <div
        className="window-handle flex items-center gap-4 border-b border-white/[0.07] bg-[#2a2a2c] px-4 py-2.5"
        onMouseEnter={() => setDotsHovered(true)}
        onMouseLeave={() => setDotsHovered(false)}
      >
        <div className="flex shrink-0 items-center gap-[7px]">
          <button
            onClick={onClose}
            className="flex h-3 w-3 items-center justify-center rounded-full bg-[#FF5F57]"
            title="Close"
          >
            {dotsHovered && <span className="text-[8px] leading-none text-[#7a1f1f]">×</span>}
          </button>
          <button onClick={() => setIsMinimized(true)} className="h-3 w-3 rounded-full bg-[#FEBC2E]" title="Minimize" />
          <button onClick={() => setIsMaximized((maximized) => !maximized)} className="h-3 w-3 rounded-full bg-[#28C840]" title="Maximize" />
        </div>

        <form onSubmit={handleUrlSubmit} className="flex-1">
          <input
            aria-label="Website address"
            value={urlInput}
            onChange={(event) => setUrlInput(event.target.value)}
            placeholder="Search or enter a website address"
            className="w-full rounded-md border border-white/[0.06] bg-[#1e1e1f] px-3 py-1.5 text-xs text-white/90 outline-none placeholder:text-white/40 focus:border-sky-500/50"
          />
        </form>

        {iframeUrl && (
          <button
            onClick={() => window.open(iframeUrl, "_blank", "noopener,noreferrer")}
            className="shrink-0 text-xs text-sky-400 hover:text-sky-300"
          >
            Open in new tab ↗
          </button>
        )}
      </div>

      <div className="relative flex-1 overflow-auto bg-gradient-to-b from-[#1c1c1e] to-[#121214]">
        {iframeUrl ? (
          <iframe
            title="Website preview"
            src={iframeUrl}
            className="h-full w-full border-0 bg-white"
            sandbox="allow-forms allow-scripts allow-same-origin allow-popups"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center p-8">
            <h2 className="mb-8 text-2xl font-light text-white/90">Favorites</h2>
            <div className="grid w-full max-w-lg grid-cols-2 gap-6 sm:grid-cols-4">
              {FAVORITES.map((favorite) => (
                <button
                  key={favorite.label}
                  onClick={() => openUrl(favorite.url)}
                  className="group flex flex-col items-center gap-2"
                >
                  <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${favorite.color} text-xl font-semibold text-white shadow-lg transition-transform group-hover:scale-105`}>
                    {favorite.icon}
                  </span>
                  <span className="text-xs text-white/60 transition-colors group-hover:text-white">
                    {favorite.label}
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-12 max-w-sm text-center text-xs leading-relaxed text-white/40">
              Enter a website address above or choose one of Adarsh&apos;s links.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
