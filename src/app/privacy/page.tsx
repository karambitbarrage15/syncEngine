import { LegalPage } from "@/components/landing/legal-page";

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      sections={[
        {
          heading: "Information We Collect",
          body: "SyncEngine collects account details you provide during sign-up (such as name and email address) and workflow metadata required to execute your automations.",
        },
        {
          heading: "Credential Encryption",
          body: "Third-party API keys and OAuth tokens stored in SyncEngine Credentials are encrypted at rest and used solely to run workflows you configure.",
        },
        {
          heading: "Data Retention & Control",
          body: "You can inspect, update, or delete your workflows, execution logs, and stored credentials from your SyncEngine workspace at any time.",
        },
      ]}
    />
  );
}
