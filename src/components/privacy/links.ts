export const languages = ["fr", "en", "es"] as const;
export type Language = (typeof languages)[number];

export const appNames = {
  fr: "Parole d’abord",
  en: "Word First",
  es: "Primero la Palabra",
};

export const policyPaths = {
  fr: "/privacy-policy/parole-dabord",
  en: "/en/privacy-policy/parole-dabord",
  es: "/es/privacy-policy/parole-dabord",
};

export const policyLanguage = (path: string) =>
  languages.find((language) => policyPaths[language] === path);
