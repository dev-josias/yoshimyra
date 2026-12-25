import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { appNames, policyPaths } from "./links";

export default function AppPolicies({ language }: { language: "fr" | "en" }) {
  return (
    <section aria-labelledby="app-policies" className="my-8 rounded-2xl border border-[#d7e7de] bg-[#f3f8f5] p-5">
      <h2 id="app-policies" className="text-sm font-semibold text-[#1d5543]">
        {language === "fr" ? "Confidentialité des applications" : "App privacy policies"}
      </h2>
      <Link href={policyPaths[language]} className="mt-4 flex items-center gap-3 hover:text-[#1d5543] hover:underline">
        <Image src="/parole-dabord/icon.png" width={44} height={44} alt="" className="rounded-xl" />
        <span className="flex-1">
          <strong className="block">{appNames[language]}</strong>
          <span className="text-sm text-slate-600">iOS &amp; Android · FR / EN / ES</span>
        </span>
        <ArrowRight aria-hidden size={20} />
      </Link>
    </section>
  );
}
