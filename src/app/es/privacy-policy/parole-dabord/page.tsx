import ParolePrivacy, { policyMetadata } from "@/components/privacy/ParolePrivacy";

export const metadata = policyMetadata("es");

export default function Page() {
  return <ParolePrivacy language="es" />;
}
