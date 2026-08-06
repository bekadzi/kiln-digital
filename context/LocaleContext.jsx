"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import en from "@/lib/i18n/en.json";
import ge from "@/lib/i18n/ge.json";

const DICTS = { en, ge };
const LocaleContext = createContext(null);

function get(obj, path) {
  return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
}

export function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("kd-locale");
    if (saved && DICTS[saved]) setLocaleState(saved);
    setMounted(true);
  }, []);

  const setLocale = useCallback((next) => {
    setLocaleState(next);
    localStorage.setItem("kd-locale", next);
  }, []);

  const t = useCallback(
    (key) => {
      const value = get(DICTS[locale], key);
      if (value === undefined) return get(DICTS.en, key) ?? key;
      return value;
    },
    [locale]
  );

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t, mounted }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
