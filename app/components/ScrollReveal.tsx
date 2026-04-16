"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (!nodes.length) {
      return;
    }

    const timers: number[] = [];

    const showWithDelay = (node: HTMLElement, delay: number) => {
      const id = window.setTimeout(() => {
        node.classList.add("is-visible");
      }, delay);
      timers.push(id);
    };

    nodes.forEach((node) => node.classList.remove("is-visible"));

    const isScrollablePage =
      document.documentElement.scrollHeight > window.innerHeight + 40;

    if (!isScrollablePage) {
      nodes.forEach((node, index) => showWithDelay(node, index * 70));

      return () => {
        timers.forEach((timerId) => window.clearTimeout(timerId));
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));

    const failSafeId = window.setTimeout(() => {
      nodes.forEach((node, index) => {
        if (!node.classList.contains("is-visible")) {
          showWithDelay(node, index * 45);
        }
      });
    }, 900);
    timers.push(failSafeId);

    return () => {
      observer.disconnect();
      timers.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, [pathname]);

  return null;
}