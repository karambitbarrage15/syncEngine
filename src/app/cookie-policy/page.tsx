import { LegalPage } from "@/components/landing/legal-page";

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      updated="December 2026"
      sections={[
        {
          heading: "Essential Cookies",
          body: "SyncEngine uses strictly necessary session cookies to keep you authenticated and protect account routes when you sign in.",
        },
        {
          heading: "No Advertising Trackers",
          body: "SyncEngine does not sell personal data or run third-party advertising cookies on the landing page or workspace.",
        },
        {
          heading: "Managing Cookies",
          body: "You can clear or block cookies through your browser settings; disabling essential session cookies may prevent signing into your SyncEngine workspace.",
        },
      ]}
    />
  );
}
