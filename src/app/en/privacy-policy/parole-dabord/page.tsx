import ParolePrivacy, { policyMetadata } from "@/components/privacy/ParolePrivacy";

export const metadata = policyMetadata("en");

export default function Page() {
  return <ParolePrivacy language="en" />;
}
