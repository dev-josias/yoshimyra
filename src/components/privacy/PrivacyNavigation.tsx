import Link from "next/link";
import Image from "next/image";
import { languages, policyPaths, type Language } from "./links";

const labels = { fr: "Français", en: "English", es: "Español" };

export default function PrivacyNavigation({ language }: { language: Language }) {
  return (
    <header lang={language} className="fixed inset-x-0 top-0 z-50 bg-white/95 shadow-sm backdrop-blur-md print:static">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-1 px-3 sm:px-10">
        <Link href={language === "en" ? "/en" : "/"} className="flex items-center gap-1 font-bold tracking-tight text-slate-900 sm:gap-2 sm:text-2xl">
          <Image src="/logo.png" width={44} height={44} alt="" className="w-8 sm:w-11" />Yoshimyra
        </Link>
        <nav className="flex rounded-full bg-slate-100 p-1 text-sm print:hidden"
          aria-label={{ fr: "Langue", en: "Language", es: "Idioma" }[language]}>
          {languages.map((code) => (
            <Link key={code} href={policyPaths[code]} hrefLang={code} lang={code} aria-label={labels[code]}
              aria-current={code === language ? "page" : undefined}
              className="flex min-h-10 min-w-10 items-center justify-center rounded-full font-medium text-slate-700 hover:bg-white aria-[current=page]:bg-[#1d5543] aria-[current=page]:text-white sm:px-4">
              <span className="sm:hidden">{code.toUpperCase()}</span>
              <span className="hidden sm:inline">{labels[code]}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
