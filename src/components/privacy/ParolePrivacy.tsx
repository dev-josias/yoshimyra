import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ChevronDown, Mail } from "lucide-react";
import { appNames, languages, policyPaths, type Language } from "./links";
import { policies, sections } from "./parole";

const origin = "https://www.yoshimyra.com";
const email = "hello@yoshimyra.com";
const policyUrl = (language: Language) => origin + policyPaths[language];

export function policyMetadata(language: Language): Metadata {
  const { title: heading, summary: description } = policies[language];
  const title = appNames[language] + " · " + heading + " | Yoshimyra";
  const url = policyUrl(language);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(languages.map((locale) => [locale, policyUrl(locale)])),
        "x-default": policyUrl("fr"),
      },
    },
    openGraph: {
      siteName: "Yoshimyra",
      title, description, url,
      locale: { fr: "fr_FR", en: "en_US", es: "es_ES" }[language],
      type: "article",
      images: [origin + "/parole-dabord/icon.png"],
    },
    twitter: { card: "summary", title, description, images: [origin + "/parole-dabord/icon.png"] },
  };
}

export default function ParolePrivacy({ language }: { language: Language }) {
  const copy = policies[language];
  const contents = (
    <ol className="space-y-1">
      {sections.map((key) => (
        <li key={key}>
          <a className="block py-2 text-sm font-medium text-slate-700 hover:text-emerald-800 hover:underline" href={"#" + key}>
            {copy.details[key][0]}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <article lang={language} id="policy" className="scroll-mt-20 text-slate-800">
      <header className="relative isolate overflow-hidden border-y border-[#ebe8dc] bg-[#faf7ef]">
        <Image src="/parole-dabord/landscape.png" fill priority sizes="(min-width: 1024px) 65vw, 100vw"
          alt="" className="-z-20 object-cover object-center lg:!left-auto lg:!w-[61%]" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-[#faf7ef] via-[#faf7ef]/95 to-[#faf7ef]/80 lg:via-[#faf7ef]/95 lg:via-45% lg:to-transparent lg:to-80%" />
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-10 lg:py-16">
          <div className="flex items-center gap-3 text-lg font-semibold text-[#205343]">
            <Image src="/parole-dabord/icon.png" width={46} height={46} alt="" className="rounded-xl" />
            {appNames[language]}
          </div>
          <h1 className="mt-5 max-w-[19ch] text-balance font-serif text-[clamp(2.1rem,5vw,3.8rem)] font-medium leading-[1.06] tracking-tight text-[#162e26]">
            {copy.title}
          </h1>
          <p className="mt-5 text-sm text-[#42574e]">
            <time dateTime="2026-12-25">{copy.date}</time> · iOS &amp; Android
          </p>
        </div>
      </header>
      <div className="mx-auto grid max-w-6xl gap-7 px-5 py-8 sm:px-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16 lg:py-14">
        <nav aria-label={copy.contents} className="hidden self-start border-l-2 border-[#c8e3d7] pl-5 lg:sticky lg:top-28 lg:block print:hidden">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#205343]">{copy.contents}</p>
          {contents}
        </nav>
        <div className="min-w-0 max-w-[72ch]">
          <p className="text-lg font-medium leading-8 text-[#1d4639] sm:text-xl">{copy.summary}</p>
          <details className="group mt-6 rounded-xl bg-[#f3f7f4] px-4 text-[#205343] lg:hidden print:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between py-4 font-semibold">
              {copy.contents}<ChevronDown size={18} className="group-open:rotate-180" aria-hidden />
            </summary>
            <div className="pb-3">{contents}</div>
          </details>
          {sections.map((key) => {
            const [title, ...paragraphs] = copy.details[key];
            return (
              <section id={key} key={key} aria-labelledby={key + "-title"}
                className="mt-8 scroll-mt-24 border-t border-slate-200 pt-7">
                <h2 id={key + "-title"} className="text-[1.38rem] font-semibold leading-snug tracking-tight text-slate-900">{title}</h2>
                {paragraphs.map((text, i) => <p key={i} className="mt-4 leading-7 text-slate-700">{text}</p>)}
                {key === "contact" && (
                  <a href={"mailto:" + email}
                    className="mt-5 inline-flex max-w-full items-center gap-2 rounded-xl bg-[#1d5543] px-4 py-3 font-medium text-white hover:bg-[#143e31]">
                    <Mail size={18} aria-hidden /><span className="break-all">{email}</span>
                  </a>
                )}
              </section>
            );
          })}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-slate-200 pt-6 text-sm text-[#205343] print:hidden">
            <Link href={language === "en" ? "/en/privacy-policy" : "/privacy-policy"}
              hrefLang={language === "en" ? "en" : "fr"} className="underline underline-offset-4">{copy.site}</Link>
            <a href="#policy" className="inline-flex items-center gap-1 font-semibold hover:underline">
              {copy.back}<ArrowUp size={15} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
