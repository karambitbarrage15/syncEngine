"use client";

import React from "react";
import Link from "next/link";

export function CTA() {
  return (
    <section className="py-20 relative overflow-hidden bg-neutral-950">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-neutral-900/50 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(ellipse_at_top,var(--primary),transparent_50%)] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 relative z-10 flex flex-col items-center justify-center text-center">
        <h2 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-400 mb-6 pb-2">
          Ready to automate your future?
        </h2>
        <p className="text-neutral-400 max-w-xl mb-8 text-lg">
          Join hundreds of developers building the next generation of automation tools. Start for free today.
        </p>

        <div>
          <Link href="/signup">
            <button
              className="relative rounded-full px-8 py-3 text-white shadow-lg overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed bg-black/50 backdrop-blur-md border border-white/10 hover:bg-black/70 transition-all cursor-pointer"
              tabIndex={0}
              type="button"
            >
              <span className="relative z-10 font-medium">Start Building Now</span>
              <div className="absolute inset-0 -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
