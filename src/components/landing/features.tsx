"use client";

import React from "react";
import { GlowingCard } from "./glowing-card";
import { Box, Sparkles, Lock, Search, Workflow } from "lucide-react";

const FEATURES = [
  {
    icon: Box,
    title: "Visual Workflow Builder",
    description:
      "Drag and drop nodes to create complex automations in minutes. No coding required.",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Nodes",
    description:
      "Leverage the power of LLMs directly within your workflows for intelligent decision making.",
  },
  {
    icon: Lock,
    title: "Enterprise-Grade Security",
    description:
      "Security-first infrastructure with end-to-end encryption for your sensitive data.",
  },
  {
    icon: Sparkles,
    title: "Real-time Analytics",
    description:
      "Monitor execution logs, track performance, and debug workflows in real-time.",
  },
  {
    icon: Search,
    title: "Global Edge Execution",
    description:
      "Deploy your workflows to our global edge network for lightning-fast response times worldwide.",
  },
  {
    icon: Workflow,
    title: "Seamless Integrations",
    description:
      "Connect with your favorite tools and services with over 20+ pre-built integrations.",
  },
];

export function Features() {
  return (
    <section className="bg-neutral-950" id="features">
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-neutral-200 to-neutral-500">
            Why Choose <strong className="text-primary font-bold">SyncEngine</strong>?
          </h2>
          <p className="text-neutral-400 max-w-lg mx-auto">
            Packed with features to supercharge your automation development.
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <li key={idx} className="min-h-[14rem] list-none">
                <GlowingCard>
                  <div className="relative flex flex-1 flex-col justify-between gap-3">
                    <div className="w-fit rounded-lg border border-white/10 p-2 bg-neutral-800">
                      <Icon className="h-4 w-4 text-white" aria-hidden="true" />
                    </div>
                    <div className="space-y-3">
                      <h3 className="-tracking-4 pt-0.5 font-sans text-xl/[1.375rem] font-semibold text-balance text-white md:text-2xl/[1.875rem]">
                        {item.title}
                      </h3>
                      <p className="font-sans text-sm/[1.125rem] text-neutral-400 md:text-base/[1.375rem]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </GlowingCard>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
