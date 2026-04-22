"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isActive, setIsActive] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const updateCursorPosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Determine if cursor should be inverted based on background
      const element = document.elementFromPoint(e.clientX, e.clientY);
      if (element) {
        const bg = window.getComputedStyle(element).backgroundColor;
        // Simple check: if rgb is dark, set dark mode cursor
        const rgb = bg.match(/\d+/g);
        if (rgb && rgb.length >= 3) {
          const brightness = (parseInt(rgb[0]) * 299 + parseInt(rgb[1]) * 587 + parseInt(rgb[2]) * 114) / 1000;
          setIsDarkMode(brightness < 128);
        }
      }
    };

    const updateCursorActive = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if hovered element is clickable
      if (
        window.getComputedStyle(target).cursor === "pointer" ||
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsActive(true);
      } else {
        setIsActive(false);
      }
    };

    window.addEventListener("mousemove", updateCursorPosition);
    window.addEventListener("mouseover", updateCursorActive);

    return () => {
      window.removeEventListener("mousemove", updateCursorPosition);
      window.removeEventListener("mouseover", updateCursorActive);
    };
  }, [pathname]); // Re-evaluate if pathname changes

  return (
    <div
      className={`custom-cursor ${isActive ? "active" : ""} ${isDarkMode ? "dark-mode-cursor" : ""}`}
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
    />
  );
}
