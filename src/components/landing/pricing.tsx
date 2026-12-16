"use client";

import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";

export function Pricing() {
  return (
    <section className="py-24 bg-neutral-950 relative overflow-hidden" id="pricing">
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white">
            Simple and Transparent Pricing
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto">
            Choose the specific plan that fits your needs. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Starter Plan */}
          <div className="relative rounded-2xl p-8 border backdrop-blur-sm border-white/10 bg-white/5 flex flex-col justify-between">
            <div>
              <div className="mb-8">
                <h3 className="text-lg font-medium text-white mb-2">Starter</h3>
                <p className="text-neutral-400 text-sm mb-6">
                  Perfect for hobbyists and students.
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">Free</span>
                  <span className="text-neutral-500">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-neutral-300 text-sm">Access to basic features</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-neutral-300 text-sm">Community support</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-neutral-300 text-sm">3 workflows</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-neutral-300 text-sm">3 Credentials</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-neutral-300 text-sm">100 executions per month</span>
                </li>
              </ul>
            </div>

            <Link href="/signup" className="w-full">
              <button
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 h-10 rounded-md px-6 w-full bg-transparent border border-white/20 text-white hover:bg-white/10 hover:text-white"
                type="button"
              >
                Get Started
              </button>
            </Link>
          </div>

          {/* Pro Plan */}
          <div className="relative rounded-2xl p-8 border backdrop-blur-sm border-primary/50 bg-primary/5 shadow-2xl shadow-primary/10 flex flex-col justify-between">
            <div className="absolute -top-3.5 right-6 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-sm">
              Most Popular
            </div>

            <div>
              <div className="mb-8">
                <h3 className="text-lg font-medium text-white mb-2">Pro</h3>
                <p className="text-neutral-400 text-sm mb-6">
                  For professionals who need more power.
                </p>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-white">$0.99</span>
                  <span className="text-neutral-500">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-neutral-300 text-sm">Early access to new features</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-neutral-300 text-sm">Priority support</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-neutral-300 text-sm">Unlimited workflows</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-neutral-300 text-sm">Unlimited Credentials</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  <span className="text-neutral-300 text-sm">Unlimited executions per month</span>
                </li>
              </ul>
            </div>

            <Link href="/signup" className="w-full">
              <button
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 rounded-md px-6 w-full shadow-md"
                type="button"
              >
                Upgrade to Pro
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
