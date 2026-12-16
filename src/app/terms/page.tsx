import { LegalPage } from "@/components/landing/legal-page";

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="December 2026"
      sections={[
        {
          heading: "Use of SyncEngine",
          body: "SyncEngine provides visual workflow automation tooling. You are responsible for ensuring your workflows and connected integrations comply with applicable laws and third-party provider terms.",
        },
        {
          heading: "Accounts & Plans",
          body: "Starter accounts include free-tier workflow, credential, and execution quotas. Pro subscriptions unlock expanded limits as displayed on the pricing page.",
        },
        {
          heading: "Service Availability",
          body: "SyncEngine is provided on an as-is basis while features evolve. Execution logs and retry controls are provided to help monitor workflow reliability.",
        },
      ]}
    />
  );
}
