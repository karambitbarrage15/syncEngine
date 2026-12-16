import Link from "next/link";
import { Footer } from "./footer";
import { Navbar } from "./navbar";

interface LegalSection {
  heading: string;
  body: string;
}

interface LegalPageProps {
  title: string;
  updated: string;
  sections: LegalSection[];
}

export function LegalPage({ title, updated, sections }: LegalPageProps) {
  return (
    <main className="min-h-screen bg-neutral-950 text-white selection:bg-primary selection:text-white flex flex-col">
      <Navbar />
      <section className="flex-1 max-w-3xl mx-auto w-full px-4 md:px-8 pt-32 pb-20">
        <Link
          href="/"
          className="text-sm text-neutral-400 hover:text-primary transition-colors inline-block mb-6"
        >
          ← Back to SyncEngine
        </Link>
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
          {title}
        </h1>
        <p className="text-sm text-neutral-500 mb-10">
          Last updated: {updated}
        </p>
        <div className="space-y-8">
          {sections.map((section) => (
            <div
              key={section.heading}
              className="space-y-2 border-t border-white/10 pt-6"
            >
              <h2 className="text-lg font-semibold text-white">
                {section.heading}
              </h2>
              <p className="text-sm md:text-base text-neutral-400 leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
