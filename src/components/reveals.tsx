"use client";

import { animate, inView, stagger } from "motion";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;
const TEXT = "p:not([data-split]), dl, a:not(:has(img, [data-split])), [data-reveal='text']";
const UNITS = `[data-split], [data-reveal='cutout'], [data-reveal='photo'], ${TEXT}`;
const PHOTO_SCALE = 1.12;
const PHOTO_INSET = `${(50 - 50 / PHOTO_SCALE).toFixed(2)}%`;

const isOwned = (element: Element) => !element.closest("[data-reveal-skip]");

function play(unit: HTMLElement, delay: number, isReduced: boolean) {
  if (unit.matches("[data-split]")) {
    const words = [...unit.querySelectorAll<HTMLElement>("[data-word] > span")];
    if (!words.length) return;
    const wordDelay = stagger(0.06, { startDelay: delay });
    if (isReduced) {
      animate(words, { opacity: [0, 1] }, { duration: 0.6, delay: wordDelay });
      return;
    }
    const axis = getComputedStyle(unit).writingMode.startsWith("vertical") ? "x" : "y";
    animate(words, { opacity: [0, 1] }, { duration: 0.3, delay: wordDelay });
    animate(words, { [axis]: ["1.6em", "0em"] }, { duration: 1, ease: EASE_OUT, delay: wordDelay }).then(
      () => words.forEach((word) => word.parentElement?.style.setProperty("clip-path", "none")),
    );
    return;
  }

  if (isReduced) {
    animate(unit, { opacity: [0, 1] }, { duration: 0.6, delay });
    return;
  }

  if (unit.matches("[data-reveal='cutout']")) {
    animate(
      unit,
      { y: ["100%", "0%"], clipPath: ["inset(0% 0% 100% 0%)", "inset(0% 0% 0% 0%)"] },
      { duration: 1.4, ease: EASE_OUT, delay },
    ).then(() => unit.style.setProperty("clip-path", "none"));
    return;
  }

  if (unit.matches("[data-reveal='photo']")) {
    animate(
      unit,
      {
        scale: [PHOTO_SCALE, 1],
        clipPath: [
          `inset(100% ${PHOTO_INSET} ${PHOTO_INSET} ${PHOTO_INSET})`,
          "inset(0% 0% 0% 0%)",
        ],
      },
      { duration: 1.3, ease: EASE_IN_OUT, delay },
    );
    return;
  }

  const rise = unit.matches("header") ? -16 : 16;
  animate(unit, { opacity: [0, 1], y: [rise, 0] }, { duration: 0.8, ease: EASE_OUT, delay });
}

export function Reveals() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const main = document.querySelector("main");
    if (!main || !root.dataset.motion) return;
    root.dataset.revealsReady = "";
    const isReduced = root.dataset.motion === "reduce";

    const hero = main.firstElementChild as HTMLElement | null;
    const heroStart = hero && !isReduced ? 0.45 : 0;
    if (hero && !isReduced) {
      animate(
        hero,
        { clipPath: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"] },
        { duration: 1, ease: EASE_IN_OUT },
      ).then(() => hero.style.setProperty("clip-path", "none"));
    }

    const candidates = [...main.querySelectorAll<HTMLElement>(UNITS)].filter(isOwned);
    const units = candidates.filter(
      (unit) => !candidates.some((other) => other !== unit && other.contains(unit)),
    );
    for (const nested of candidates.filter((unit) => !units.includes(unit))) {
      if (nested.matches(TEXT)) nested.style.opacity = "1";
    }

    let queue: HTMLElement[] = [];
    let frame = 0;
    const flush = () => {
      const batch = queue.sort((a, b) =>
        a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
      );
      queue = [];
      frame = 0;
      batch.forEach((unit, index) => {
        const start = hero?.contains(unit) ? heroStart : 0;
        play(unit, start + index * 0.09, isReduced);
      });
    };

    const enqueue = (unit: HTMLElement) => {
      queue.push(unit);
      frame ||= requestAnimationFrame(flush);
    };

    const stops = units.map((unit) => {
      if (hero?.contains(unit)) {
        enqueue(unit);
        return () => {};
      }
      const target = unit.matches("[data-reveal]:is(img)") ? unit.parentElement ?? unit : unit;
      const stop = inView(
        target,
        () => {
          stop();
          enqueue(unit);
        },
        { margin: unit.matches(TEXT) ? "0px" : "0px 0px -10% 0px" },
      );
      return stop;
    });

    return () => {
      stops.forEach((stop) => stop());
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  return null;
}
