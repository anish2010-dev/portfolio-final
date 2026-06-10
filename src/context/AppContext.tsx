"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface AppState {
  lang: "en" | "jp";
  setLang: (l: "en" | "jp") => void;
  crt: boolean;
  setCrt: (v: boolean) => void;
  introComplete: boolean;
  setIntroComplete: (v: boolean) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<"en" | "jp">("en");
  const [crt, setCrtState] = useState(false);
  const [introComplete, setIntroComplete] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem("portfolio-lang") as "en" | "jp" | null;
    const savedCrt = localStorage.getItem("portfolio-crt");
    if (savedLang) setLangState(savedLang);
    if (savedCrt) setCrtState(savedCrt === "true");
  }, []);

  const setLang = (l: "en" | "jp") => {
    setLangState(l);
    localStorage.setItem("portfolio-lang", l);
  };

  const setCrt = (v: boolean) => {
    setCrtState(v);
    localStorage.setItem("portfolio-crt", String(v));
  };

  return (
    <AppContext.Provider value={{ lang, setLang, crt, setCrt, introComplete, setIntroComplete }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
