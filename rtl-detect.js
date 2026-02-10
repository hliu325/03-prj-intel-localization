// Auto-detect page language changes and apply RTL/LTR accordingly
const RTL_LANGS = ["ar", "he", "fa", "ur", "ps", "dv", "ku", "sd", "yi"];

function isRtlLanguage(lang) {
  if (!lang) return false;
  const base = lang.toLowerCase().split("-")[0];
  return RTL_LANGS.includes(base);
}

function applyDirection() {
  const html = document.documentElement;
  const lang = html.getAttribute("lang") || "";
  if (isRtlLanguage(lang)) {
    html.setAttribute("dir", "rtl");
  } else {
    html.setAttribute("dir", "ltr");
  }
}

// Run on load
applyDirection();

// Watch for language changes
const observer = new MutationObserver(() => {
  applyDirection();
});

observer.observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["lang"],
});
