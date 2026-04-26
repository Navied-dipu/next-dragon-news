"use client";

import { useState, useEffect } from "react";

export default function Loading() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 1;
      });
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-screen w-screen flex-col items-center justify-center gap-8 bg-white">

      {/* Spinner */}
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-gray-200 border-t-gray-800" />

      {/* Text */}
      <div className="flex flex-col items-center gap-1">
        <p className="text-sm font-medium text-gray-800">Loading</p>
        <p className="text-xs text-gray-400">{progress}%</p>
      </div>

      {/* Progress bar */}
      <div className="h-0.5 w-48 overflow-hidden rounded-full bg-gray-100">
        <div
          className="h-full rounded-full bg-gray-800 transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

    </div>
  );
}