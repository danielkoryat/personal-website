export const THEME_STORAGE_KEY = "theme";

/**
 * Inlined in <head> so the first paint already has the right theme. Follows
 * the system setting until the visitor picks a theme with the toggle.
 */
export const themeScript = `(function(){try{var k="${THEME_STORAGE_KEY}",m=window.matchMedia("(prefers-color-scheme: dark)"),d=document.documentElement;d.classList.add("js");function a(){var s=localStorage.getItem(k);d.classList.toggle("dark",s?s==="dark":m.matches)}a();m.addEventListener("change",a)}catch(e){}})();`;
