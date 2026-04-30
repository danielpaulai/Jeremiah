"use client";

import { useState } from "react";

export function Portrait({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <>
      {!failed && (
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover z-10"
          onError={() => setFailed(true)}
        />
      )}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center px-6">
          <div className="font-display text-7xl text-white/30">J</div>
          <div className="text-[10px] mt-2 uppercase tracking-widest text-white/40">
            drop image at <span className="font-mono">/public/jeremiah.jpg</span>
          </div>
        </div>
      </div>
    </>
  );
}
