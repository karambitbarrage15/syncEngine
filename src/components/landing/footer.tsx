"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Github, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-neutral-950 py-12 md:py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8">
        <nav aria-label="Footer" className="mb-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {/* Brand column */}
            <div className="sm:col-span-2 lg:col-span-2 flex flex-col">
              <Link className="flex items-center gap-3 mb-4" href="/">
                <Image
                  src="/logos/logo.svg"
                  alt="nodebase.ai"
                  width={56}
                  height={56}
                  className="w-10 h-10 object-contain"
                />
                <span className="font-bold text-xl tracking-tighter text-white">
                  Nodebase
                </span>
              </Link>
              <p className="text-neutral-400 text-sm max-w-md mb-6">
                Building the next generation of automation infrastructure. Visual workflows for modern developers.
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <Link
                  aria-label="Nodebase on GitHub"
                  className="text-neutral-400 hover:text-white transition-colors"
                  href="https://github.com/Raghav1428/nodebase"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-5 w-5" />
                  <span className="sr-only">GitHub</span>
                </Link>
                <Link
                  aria-label="Raghav Seth on LinkedIn"
                  className="text-neutral-400 hover:text-white transition-colors"
                  href="http://www.linkedin.com/in/raghav-seth-a49902205"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="h-5 w-5" />
                  <span className="sr-only">LinkedIn</span>
                </Link>
              </div>
            </div>

            {/* Product Column */}
            <div>
              <h3 className="font-semibold text-white mb-4">Product</h3>
              <ul aria-label="Product links" className="space-y-2" role="list">
                <li>
                  <Link className="text-neutral-400 hover:text-white text-sm transition-colors" href="#features">
                    Features
                  </Link>
                </li>
                <li>
                  <Link className="text-neutral-400 hover:text-white text-sm transition-colors" href="#pricing">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link className="text-neutral-400 hover:text-white text-sm transition-colors" href="/workflows">
                    Workflows
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal Column */}
            <div>
              <h3 className="font-semibold text-white mb-4">Legal</h3>
              <ul aria-label="Legal links" className="space-y-2" role="list">
                <li>
                  <Link className="text-neutral-400 hover:text-white text-sm transition-colors" href="/privacy">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link className="text-neutral-400 hover:text-white text-sm transition-colors" href="/terms">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link className="text-neutral-400 hover:text-white text-sm transition-colors" href="/cookie-policy">
                    Cookie Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} Nodebase. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
