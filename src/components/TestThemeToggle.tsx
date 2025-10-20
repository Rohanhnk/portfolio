"use client";

import { useState, useEffect } from "react";

export default function TestThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const initialDark = saved === "dark";
    setIsDark(initialDark);
    updateTheme(initialDark);
  }, []);

  const updateTheme = (dark: boolean) => {
    if (dark) {
      document.documentElement.classList.add("dark");
      document.body.style.backgroundColor = "#1f2937";
      document.body.style.color = "#f9fafb";
    } else {
      document.documentElement.classList.remove("dark");
      document.body.style.backgroundColor = "#ffffff";
      document.body.style.color = "#111827";
    }
  };

  const handleToggle = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    localStorage.setItem("theme", newDark ? "dark" : "light");
    updateTheme(newDark);
    console.log("Theme toggled to:", newDark ? "dark" : "light");
  };

  return (
    <>
      <div className="fixed top-20 right-6 z-40 px-2 py-1 bg-red-500 text-white text-xs rounded">
        {isDark ? "DARK" : "LIGHT"}
      </div>

      <button
        onClick={handleToggle}
        className="fixed top-6 right-6 z-50 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200"
        style={{
          backgroundColor: isDark ? "#374151" : "#ffffff",
          border: "1px solid #e5e7eb",
          color: isDark ? "#f9fafb" : "#374151",
        }}
      >
        {isDark ? "☀️" : "🌙"}
      </button>
    </>
  );
}
