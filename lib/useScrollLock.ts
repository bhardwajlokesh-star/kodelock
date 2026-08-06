"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";

/**
 * Holds the page still while a dialog is open.
 *
 * Three things are needed together, and each covers a gap the others leave:
 *  - Lenis runs its own wheel loop on the window, so it keeps scrolling the
 *    page unless it is explicitly stopped.
 *  - The scrolling element is <html>, not <body>, so locking body alone does
 *    nothing.
 *  - Removing the scrollbar shifts the layout sideways, so the width it
 *    occupied is added back as padding.
 *
 * The dialog's own scroll container still needs `data-lenis-prevent` so Lenis
 * ignores wheel events over it.
 */
export function useScrollLock(active: boolean) {
  const lenis = useLenis();

  useEffect(() => {
    if (!active) return;

    const html = document.documentElement;
    const scrollbar = window.innerWidth - html.clientWidth;
    const prevOverflow = html.style.overflow;
    const prevPadding = html.style.paddingRight;

    html.style.overflow = "hidden";
    if (scrollbar > 0) html.style.paddingRight = `${scrollbar}px`;
    lenis?.stop();

    return () => {
      html.style.overflow = prevOverflow;
      html.style.paddingRight = prevPadding;
      lenis?.start();
    };
  }, [active, lenis]);
}
