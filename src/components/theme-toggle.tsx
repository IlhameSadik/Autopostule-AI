"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";

const THEME_EVENT = "autopostule-theme-change";

function getPreferredDarkMode() {
  if (typeof window === "undefined") return false;
  const saved = window.localStorage.getItem("autopostule-theme");
  if (saved) return saved === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function subscribeToTheme(callback: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", callback);
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    media.removeEventListener("change", callback);
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeToTheme, getPreferredDarkMode, () => false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("autopostule-theme", next ? "dark" : "light");
    window.dispatchEvent(new Event(THEME_EVENT));
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Passer en mode clair" : "Passer en mode sombre"}
      className={`
        inline-flex items-center gap-2.5 rounded-full px-4 py-2
        text-sm font-medium transition-all duration-150
        hover:-translate-y-0.5 active:scale-95
        ${dark
          ? "bg-slate-800 border border-slate-600 text-slate-100 shadow-md shadow-black/30"
          : "bg-white border-[1.5px] border-slate-300 text-slate-800 shadow-sm"
        }
      `}
    >
      <span className={`
        relative w-9 h-5 rounded-full flex-shrink-0 transition-colors duration-200
        ${dark ? "bg-slate-900 border border-slate-600" : "bg-slate-100 border border-slate-300"}
      `}>
        <span className={`
          absolute top-[3px] w-3.5 h-3.5 rounded-full flex items-center justify-center
          transition-all duration-200
          ${dark ? "left-[18px] bg-indigo-400" : "left-[3px] bg-amber-400"}
        `}>
          {dark
            ? <Moon className="w-2.5 h-2.5 text-white" />
            : <Sun  className="w-2.5 h-2.5 text-white" />
          }
        </span>
      </span>
      <span>{dark ? "Dark" : "Light"}</span>
    </button>
  );
}