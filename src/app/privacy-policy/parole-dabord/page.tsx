import ParolePrivacy, { policyMetadata } from "@/components/privacy/ParolePrivacy";

export const metadata = policyMetadata("fr");

export default function Page() {
  return <ParolePrivacy language="fr" />;
}
