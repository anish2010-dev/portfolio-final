"use client";

import { useApp } from "@/context/AppContext";

export default function CRTEffect() {
  const { crt } = useApp();

  if (!crt) return null;

  return <div className="crt-overlay" aria-hidden="true" />;
}
