"use client";

import { useEffect } from "react";
import { usePrefsStore } from "@/stores/prefs-store";

export function LowDataRoot() {
  const lowDataMode = usePrefsStore((state) => state.lowDataMode);

  useEffect(() => {
    document.documentElement.dataset.lowData = lowDataMode ? "1" : "0";
  }, [lowDataMode]);

  return null;
}
