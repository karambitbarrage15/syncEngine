"use client";

import React from "react";
import Image from "next/image";
import { ParticleCanvas } from "./particle-canvas";

export function Hero() {
  return (
    <div className="w-full relative antialiased overflow-hidden" id="home">
      {/* Background Animated Canvas with gradient mask */}
      <div className="absolute inset-0 top-16 w-full h-full">
        <ParticleCanvas />
        <div className="absolute inset-0 bg-neutral-950/30 bg-gradient-to-t from-neutral-950 via-transparent to-transparent pointer-events-none" />
      </div>

      <div className="h-[60rem] md:h-[80rem] flex items-center justify-center relative p-2 md:p-20">
        <div className="py-10 md:py-40 w-full relative" style={{ perspective: "1000px" }}>
          {/* Hero text */}
          <div className="div max-w-5xl mx-auto text-center mb-8 md:mb-12">
            <h1 className="text-5xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 text-center font-sans tracking-tight mb-6">
              Automate your workflows
            </h1>
            <p className="text-neutral-200/90 max-w-lg mx-auto my-4 text-base md:text-xl text-center relative z-10 font-light tracking-wide">
              Build, test, and deploy powerful automation workflows visually. No coding required. Just drag, drop, and automate.
            </p>
          </div>

          {/* 3D Tilted Workflow Canvas Mockup */}
          <div
            className="max-w-5xl mt-0 mx-auto h-auto w-full border-4 border-[#6C6C6C] p-2 md:p-6 bg-[#222222] rounded-[30px] shadow-2xl transition-transform duration-500 [transform:scale(1.05)_rotateX(20deg)] hover:[transform:scale(1.02)_rotateX(0deg)]"
            style={{
              boxShadow:
                "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a, 0 233px 65px #00000003",
            }}
          >
            <div className="w-full overflow-hidden rounded-2xl bg-gray-100 dark:bg-zinc-900 md:rounded-2xl md:p-4">
              <div className="relative h-full w-full">
                <Image
                  src="/use-cases/image.png"
                  alt="SyncEngine visual workflow canvas"
                  width={1911}
                  height={929}
                  className="rounded-2xl object-cover h-full object-left-top w-full"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
