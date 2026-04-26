"use client";

import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-base-100 flex items-center justify-center overflow-hidden relative">
            {/* Animated background blobs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary opacity-10 rounded-full blur-3xl animate-pulse" />
                <div
                    className="absolute -bottom-40 -right-40 w-96 h-96 bg-secondary opacity-10 rounded-full blur-3xl animate-pulse"
                    style={{ animationDelay: "1.5s" }}
                />
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent opacity-5 rounded-full blur-3xl animate-pulse"
                    style={{ animationDelay: "0.75s" }}
                />
            </div>

            {/* Dot grid texture */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage:
                        "radial-gradient(circle, currentColor 1px, transparent 1px)",
                    backgroundSize: "32px 32px",
                }}
            />

            <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
                {/* Glitchy 404 */}
                <div className="relative inline-block mb-2">
                    <span
                        className="text-[10rem] font-black leading-none text-base-content select-none"
                        style={{
                            fontFamily: "'Georgia', serif",
                            letterSpacing: "-0.05em",
                        }}
                    >
                        404
                    </span>
                    {/* Glitch layers */}
                    <span
                        className="absolute inset-0 text-[10rem] font-black leading-none text-primary select-none"
                        style={{
                            fontFamily: "'Georgia', serif",
                            letterSpacing: "-0.05em",
                            clipPath: "polygon(0 20%, 100% 20%, 100% 40%, 0 40%)",
                            transform: "translateX(-3px)",
                            opacity: 0.6,
                            animation: "glitch-1 3s infinite",
                        }}
                    >
                        404
                    </span>
                    <span
                        className="absolute inset-0 text-[10rem] font-black leading-none text-secondary select-none"
                        style={{
                            fontFamily: "'Georgia', serif",
                            letterSpacing: "-0.05em",
                            clipPath: "polygon(0 60%, 100% 60%, 100% 75%, 0 75%)",
                            transform: "translateX(3px)",
                            opacity: 0.6,
                            animation: "glitch-2 3s infinite",
                        }}
                    >
                        404
                    </span>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-4 my-6">
                    <div className="flex-1 h-px bg-base-content opacity-10" />
                    <div className="badge badge-outline badge-lg font-mono tracking-widest uppercase text-xs opacity-50">
                        Page Not Found
                    </div>
                    <div className="flex-1 h-px bg-base-content opacity-10" />
                </div>

                {/* Message */}
                <p className="text-base-content/60 text-lg mb-10 leading-relaxed">
                    Looks like this page wandered off into the void. <br />
                    It might have been moved, deleted, or never existed.
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/" className="btn btn-primary btn-lg gap-2 min-w-40">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                            />
                        </svg>
                        Go Home
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="btn btn-ghost btn-lg gap-2 min-w-40"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M11 17l-5-5m0 0l5-5m-5 5h12"
                            />
                        </svg>
                        Go Back
                    </button>
                </div>

                {/* Footer hint */}
                <p className="mt-12 text-xs text-base-content/30 font-mono tracking-wider">
                    ERROR 404 · NOT_FOUND
                </p>
            </div>

            {/* Glitch keyframes */}
            <style>{`
        @keyframes glitch-1 {
          0%, 90%, 100% { transform: translateX(-3px); opacity: 0; }
          92%, 94% { transform: translateX(-3px); opacity: 0.6; }
          93% { transform: translateX(3px); opacity: 0.6; }
        }
        @keyframes glitch-2 {
          0%, 90%, 100% { transform: translateX(3px); opacity: 0; }
          92%, 94% { transform: translateX(3px); opacity: 0.6; }
          93% { transform: translateX(-3px); opacity: 0.6; }
        }
      `}</style>
        </div>
    );
}