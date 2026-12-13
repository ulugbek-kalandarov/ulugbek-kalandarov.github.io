import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/provider";
import { resolveTheme, type Theme } from "@/lib/theme";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      let saved: string | null = null;
      try { saved = window.localStorage.getItem("theme"); } catch { /* Storage can be unavailable. */ }
      const next = resolveTheme(saved, system.matches);
      setTheme(next);
      document.documentElement.classList.toggle("dark", next === "dark");
    };
    sync();
    system.addEventListener("change", sync);
    window.addEventListener("storage", sync);
    return () => { system.removeEventListener("change", sync); window.removeEventListener("storage", sync); };
  }, []);

  return (
    <Button variant="ghost" size="icon"
      type="button"
      aria-label={theme === "dark" ? t.misc.lightMode : t.misc.darkMode}
      onClick={() => {
        const next = theme === "dark" ? "light" : "dark";
        setTheme(next);
        document.documentElement.classList.toggle("dark", next === "dark");
        try { window.localStorage.setItem("theme", next); } catch { /* The toggle still works without storage. */ }
      }}
      className={`inline-flex size-9 shrink-0 items-center justify-center rounded-[6px] border border-border bg-card text-foreground transition-colors hover:border-primary hover:text-link ${className}`}
    >
      {theme === "dark" ? (
        <Sun className="size-4" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Moon className="size-4" strokeWidth={1.75} aria-hidden="true" />
      )}
    </Button>
  );
}