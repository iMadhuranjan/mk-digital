"use client";
import { useEffect } from "react";

export default function AdminCursorFix() {
  useEffect(() => {
    const style = document.createElement("style");
    style.id = "admin-cursor-fix";
    style.textContent = `
      *, *::before, *::after { cursor: auto !important; }
      button, [role="button"], a, label, select,
      [type="button"], [type="submit"], [type="reset"] { cursor: pointer !important; }
      input, textarea { cursor: text !important; }
    `;
    document.head.appendChild(style);
    return () => { document.getElementById("admin-cursor-fix")?.remove(); };
  }, []);
  return null;
}
