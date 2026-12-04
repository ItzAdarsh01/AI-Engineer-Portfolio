"use client";

import { useState } from "react";

interface GalleryProps {
    onClose?: () => void;
}

export default function Gallery({ onClose }: GalleryProps) {
    const [dotsHovered, setDotsHovered] = useState(false);

    return (
        <div
            className="w-[680px] max-w-[90vw] overflow-hidden rounded-xl border border-white/10 bg-[#1c1c1e] text-white shadow-2xl"
            style={{ fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif" }}
        >
            <div
                className="window-handle relative flex items-center justify-between border-b border-white/[0.07] bg-[#2a2a2c] px-4 py-[10px]"
                onMouseEnter={() => setDotsHovered(true)}
                onMouseLeave={() => setDotsHovered(false)}
            >
                <div className="flex items-center gap-[7px]">
                    <button
                        onClick={onClose}
                        className="flex h-3 w-3 items-center justify-center rounded-full bg-[#FF5F57]"
                        title="Close"
                    >
                        {dotsHovered && <span className="text-[8px] leading-none text-[#7a1f1f]">×</span>}
                    </button>
                    <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
                    <span className="h-3 w-3 rounded-full bg-[#28C840]" />
                </div>
                <span className="absolute left-1/2 -translate-x-1/2 text-[13px] font-medium tracking-wide text-white/50">
                    Photos
                </span>
                <span className="text-xs text-white/40">Library</span>
            </div>

            <div className="flex h-[340px] items-center justify-center bg-[#1a1a1c] p-8">
                <div className="max-w-sm text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-3xl" aria-hidden="true">
                        ▧
                    </div>
                    <h2 className="text-base font-medium text-white/85">Photos coming soon</h2>
                    <p className="mt-2 text-sm leading-relaxed text-white/45">
                        Adarsh&apos;s photos and portfolio visuals will be added here.
                    </p>
                </div>
            </div>
        </div>
    );
}
