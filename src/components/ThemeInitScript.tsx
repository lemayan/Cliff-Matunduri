"use client";

import { useRef } from "react";
import { useServerInsertedHTML } from "next/navigation";

const themeInitScript = `(function(){try{var s=window.localStorage.getItem('cliff-theme');var t=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.dataset.theme='dark';document.documentElement.style.colorScheme='dark';}})();`;

export function ThemeInitScript() {
  const isInserted = useRef(false);

  useServerInsertedHTML(() => {
    if (isInserted.current) {
      return null;
    }
    isInserted.current = true;
    return (
      <script
        id="cliff-theme-init"
        dangerouslySetInnerHTML={{ __html: themeInitScript }}
      />
    );
  });

  return null;
}
