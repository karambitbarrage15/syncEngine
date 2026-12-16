"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-black/20 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="font-bold text-xl tracking-tighter flex items-center gap-2">
          <Image
            src="/logos/logo.svg"
            alt="SyncEngine"
            width={72}
            height={72}
            className="w-10 h-10 object-contain"
          />
          <span className="font-bold text-xl tracking-tighter text-white">
            SyncEngine
          </span>
        </Link>

        {/* Desktop Navigation Menu */}
        <div className="hidden md:block">
          <nav
            aria-label="Main"
            className="group/navigation-menu relative flex max-w-max flex-1 items-center justify-center"
          >
            <div style={{ position: "relative" }}>
              <ul className="group flex flex-1 list-none items-center justify-center gap-1">
                <li>
                  <Link
                    href="#home"
                    className="inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-transparent text-white hover:bg-primary/10 focus:bg-primary/10 hover:text-primary focus:text-primary transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="#features"
                    className="inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-transparent text-white hover:bg-primary/10 focus:bg-primary/10 hover:text-primary focus:text-primary transition-colors"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="#pricing"
                    className="inline-flex h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium bg-transparent text-white hover:bg-primary/10 focus:bg-primary/10 hover:text-primary focus:text-primary transition-colors"
                  >
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium hover:text-primary transition-colors text-neutral-200"
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium transition-all bg-primary text-primary-foreground hover:bg-primary/90 h-8 rounded-md gap-1.5 px-3 shadow-sm"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-3">
          <Link
            href="/signup"
            className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1.5 rounded-md"
          >
            Get Started
          </Link>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-neutral-400 hover:text-white focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/10 bg-neutral-950/95 px-4 pt-3 pb-6 space-y-3">
          <Link
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-medium text-neutral-300 hover:text-white rounded-md hover:bg-white/5"
          >
            Home
          </Link>
          <Link
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-medium text-neutral-300 hover:text-white rounded-md hover:bg-white/5"
          >
            Features
          </Link>
          <Link
            href="#pricing"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-base font-medium text-neutral-300 hover:text-white rounded-md hover:bg-white/5"
          >
            Pricing
          </Link>
          <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center py-2 text-sm font-medium text-neutral-300 hover:text-white border border-white/10 rounded-md"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
