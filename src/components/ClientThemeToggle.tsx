"use client";

import { useEffect, useState } from "react";
import ThemeToggleButton from "./ThemeToggleButton";

export default function ClientThemeToggle() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render on server or before hydration
  if (!mounted) {
    return null;
  }

  return <ThemeToggleButton />;
}
