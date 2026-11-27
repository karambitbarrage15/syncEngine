"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Zap, Activity, Layers, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const TABS = [
  {
    id: "realtime",
    title: "Real-time Execution",
    icon: Activity,
    subtitle: "Inspect step outputs, execution latency, and retry logic in real time.",
    image: "/screenshots/realtime-execution.png",
  },
  {
    id: "ecosystem",
    title: "Connected Services",
    icon: Layers,
    subtitle: "Connect Slack, Google Forms, Stripe, Discord, AI models & custom APIs.",
    image: "/screenshots/all-services.png",
  },
  {
    id: "management",
    title: "Workflow Management",
    icon: Zap,
    subtitle: "Organize, tag, and schedule event-driven automations across projects.",
    image: "/screenshots/various-workflows.png",
  },
];

export function Showcase() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="showcase" className="py-24 bg-neutral-950 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Engineered for Reliability at Scale
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg">
            Every step is logged, observable, and resilient. Zero black boxes. Full transparency over all automated tasks.
          </p>
        </div>

        {/* Tab Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {TABS.map((tab, idx) => {
            const Icon = tab.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-105"
                    : "bg-neutral-900/60 border border-white/10 text-neutral-300 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className="size-4" />
                <span>{tab.title}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Preview */}
        <div className="relative rounded-2xl md:rounded-3xl border border-white/10 bg-neutral-900/40 p-3 md:p-6 backdrop-blur-md shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-white/10 mb-4 gap-2">
            <div>
              <h3 className="text-lg font-semibold text-white">
                {TABS[activeTab].title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400">
                {TABS[activeTab].subtitle}
              </p>
            </div>
            <Link href="/workflows">
              <Button size="sm" variant="outline" className="border-white/15 text-xs gap-1">
                Open in Workflows
                <ArrowUpRight className="size-3.5" />
              </Button>
            </Link>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-neutral-950">
            <Image
              src={TABS[activeTab].image}
              alt={TABS[activeTab].title}
              width={1920}
              height={1080}
              className="w-full h-auto object-cover rounded-xl transition-all duration-300"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
