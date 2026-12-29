"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ROOMS, type RoomSlug } from "@/data/rooms";
import styles from "./site-menu.module.css";

const EASE = [0.23, 1, 0.32, 1] as const;

export function SiteMenu({ section }: { section?: RoomSlug | "home" }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;
    const trigger = triggerRef.current;
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("button")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key !== "Tab" || !panelRef.current) return;
      const items = panelRef.current.querySelectorAll<HTMLElement>("a, button");
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.documentElement.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-expanded={isOpen}
        aria-label="Open menu"
        onClick={() => {
          setHasOpened(true);
          setIsOpen(true);
        }}
      >
        <span className={styles.bars} aria-hidden />
      </button>
      {hasOpened &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
                className={styles.menu}
                exit={{ opacity: 0, transition: { duration: 0.2, ease: EASE } }}
              >
                <motion.div
                  data-tone="ink"
                  className={styles.top}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { duration: 0.3, ease: EASE } }}
                >
                  <Link href="/" className={styles.home} onClick={close}>
                    Ilé, Gida, Ụlọ
                  </Link>
                  <button
                    type="button"
                    className={styles.close}
                    aria-label="Close menu"
                    onClick={close}
                  >
                    <span className={styles.cross} aria-hidden />
                  </button>
                </motion.div>
                <nav aria-label="Main" className={styles.rooms}>
                  {ROOMS.map(({ slug, title, tone }, index) => (
                    <motion.div
                      key={slug}
                      data-tone={tone}
                      className={styles.band}
                      initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
                      animate={
                        reduce
                          ? { opacity: 1 }
                          : {
                              clipPath: "inset(0 0 0% 0)",
                              transition: { duration: 0.5, delay: index * 0.05, ease: EASE },
                            }
                      }
                    >
                      <Link
                        href={`/${slug}`}
                        className={styles.room}
                        aria-current={slug === section ? "page" : undefined}
                        onClick={close}
                      >
                        <motion.span
                          className={styles.roomTitle}
                          initial={reduce ? false : { y: "60%", opacity: 0 }}
                          animate={{
                            y: 0,
                            opacity: 1,
                            transition: { duration: 0.5, delay: 0.1 + index * 0.05, ease: EASE },
                          }}
                        >
                          {title}
                        </motion.span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
