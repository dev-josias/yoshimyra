import AppPolicies from "@/components/privacy/AppPolicies";

export default function PrivacyPolicyEn() {
  return (
    <main className="max-w-3xl mx-auto py-16 px-4 text-gray-800">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

      <p className="mb-4">Last updated: July 2, 2025</p>

      <AppPolicies language="en" />

      <p className="mb-4">
        This policy explains how <strong>Yoshimyra SARL</strong> collects, uses,
        and protects your personal information. We are committed to complying
        with the General Data Protection Regulation (GDPR).
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Data we collect</h2>
      <ul className="list-disc pl-5 mb-4">
        <li>Name, email, and billing details</li>
        <li>IP address and browsing data</li>
        <li>Technical usage data related to our services</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. Use of your data</h2>
      <p className="mb-4">We use your data to:</p>
      <ul className="list-disc pl-5 mb-4">
        <li>Deliver and improve our services</li>
        <li>Process payments via Paddle</li>
        <li>Provide support and respond to inquiries</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Data sharing</h2>
      <p className="mb-4">
        Your data may be shared with:
        <br />- Our payment processor - Trusted partners (e.g., hosting,
        analytics)
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Your rights</h2>
      <p className="mb-4">
        You can access, update, or delete your data. To do so, contact us at{" "}
        <a href="mailto:hello@yoshimyra.com" className="underline">
          hello@yoshimyra.com
        </a>
        .
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Security</h2>
      <p className="mb-4">
        We implement organizational and technical measures to keep your data
        secure.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">6. Cookies</h2>
      <p className="mb-4">
        We use cookies to improve navigation and gather analytics.
      </p>
    </main>
  );
}
