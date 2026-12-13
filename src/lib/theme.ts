export type Theme = "dark" | "light";

export function resolveTheme(saved: string | null, systemDark: boolean): Theme {
  return saved === "dark" || saved === "light" ? saved : systemDark ? "dark" : "light";
}

// Run before first paint; do not persist the system fallback as an explicit choice.
export const themeBootstrap = `try{var t=localStorage.getItem('theme');var d=t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d)}catch(e){document.documentElement.classList.toggle('dark',matchMedia('(prefers-color-scheme: dark)').matches)}`;
