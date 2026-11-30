const storageKey = "workx.site.language";
const switchButton = document.getElementById("language-switch");
const languageVariants = document.querySelectorAll("[data-language]");
const translations = [];

for (const [attribute, property] of [
  ["data-en", "textContent"],
  ["data-en-content", "content"],
  ["data-en-aria-label", "ariaLabel"],
  ["data-en-alt", "alt"],
  ["data-en-href", "href"],
]) {
  for (const element of document.querySelectorAll(`[${attribute}]`)) {
    translations.push({
      element,
      property,
      "zh-CN": element[property],
      en: element.getAttribute(attribute),
    });
  }
}

function browserLanguage() {
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const language of languages) {
    const primary = language.toLowerCase().split("-")[0];
    if (primary === "zh") return "zh-CN";
    if (primary === "en") return "en";
  }
  return "en";
}

function showLanguage(language) {
  document.documentElement.lang = language;
  for (const translation of translations) {
    translation.element[translation.property] = translation[language];
  }
  for (const element of languageVariants) {
    element.hidden = element.dataset.language !== language;
  }
  switchButton.lang = language === "en" ? "zh-CN" : "en";
  switchButton.textContent = language === "en" ? "中文" : "English";
}

let preference;
try {
  const saved = localStorage.getItem(storageKey);
  if (saved === "en" || saved === "zh-CN") preference = saved;
} catch {
  // Storage can be unavailable in private browsing or for a local file.
}

showLanguage(preference ?? browserLanguage());
switchButton.hidden = false;
switchButton.addEventListener("click", () => {
  preference = switchButton.lang;
  showLanguage(preference);
  try {
    localStorage.setItem(storageKey, preference);
  } catch {
    // The selection still applies for the current visit.
  }
});

window.addEventListener("languagechange", () => {
  if (!preference) showLanguage(browserLanguage());
});
