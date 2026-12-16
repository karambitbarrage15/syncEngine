"use client";

import React, { useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

interface GlowingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spread?: number;
  borderWidth?: number;
}

export function GlowingCard({
  children,
  className,
  spread = 80,
  borderWidth = 3,
  ...props
}: GlowingCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [startAngle, setStartAngle] = useState(0);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    let angle = (Math.atan2(y, x) * 180) / Math.PI;
    if (angle < 0) angle += 360;
    setStartAngle(angle);
    setActive(1);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setActive(0);
  }, []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative h-full rounded-2xl border border-white/5 p-2 md:rounded-3xl md:p-3 bg-neutral-900/50 transition-all duration-300 group",
        className
      )}
      {...props}
    >
      {/* Glowing border container matching Aceternity GlowingEffect */}
      <div
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={
          {
            "--blur": "0px",
            "--spread": `${spread}`,
            "--start": `${startAngle}`,
            "--active": `${active}`,
            "--glowingeffect-border-width": `${borderWidth}px`,
            "--repeating-conic-gradient-times": "5",
            "--gradient": `radial-gradient(circle, #dd7bbb 10%, #dd7bbb00 20%),
              radial-gradient(circle at 40% 40%, #d79f1e 5%, #d79f1e00 15%),
              radial-gradient(circle at 60% 60%, #5a922c 10%, #5a922c00 20%), 
              radial-gradient(circle at 40% 60%, #4c7894 10%, #4c789400 20%),
              repeating-conic-gradient(
                from 236.84deg at 50% 50%,
                #dd7bbb 0%,
                #d79f1e calc(25% / var(--repeating-conic-gradient-times)),
                #5a922c calc(50% / var(--repeating-conic-gradient-times)), 
                #4c7894 calc(75% / var(--repeating-conic-gradient-times)),
                #dd7bbb calc(100% / var(--repeating-conic-gradient-times))
              )`,
          } as React.CSSProperties
        }
      >
        <div
          className={cn(
            "rounded-[inherit] absolute inset-0 pointer-events-none transition-opacity duration-300",
            active ? "opacity-100" : "opacity-0"
          )}
          style={{
            padding: `${borderWidth}px`,
            background: `conic-gradient(from calc((var(--start) - var(--spread)) * 1deg), transparent 0deg, #dd7bbb 25deg, #e05d38 55deg, #d79f1e 90deg, #4c7894 125deg, transparent calc(var(--spread) * 2deg))`,
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
      </div>

      <div className="border-0.75 relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl p-6 md:p-6 shadow-none">
        {children}
      </div>
    </div>
  );
}
