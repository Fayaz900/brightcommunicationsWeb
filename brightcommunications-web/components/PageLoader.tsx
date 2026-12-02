"use client";

import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { hasAppBooted, markAppBooted } from "@/lib/intro-state";

const emptySubscribe = () => () => {};

export function PageLoader() {
  const skippedOnBoot = useSyncExternalStore(
    emptySubscribe,
    hasAppBooted,
    () => false
  );
  const [done, setDone] = useState(false);
  const loaderRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (skippedOnBoot) {
      document.body.classList.remove("is-loading");
      return;
    }

    document.body.classList.add("is-loading");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.body.classList.remove("is-loading");
      document.documentElement.setAttribute("data-hero-intro-fired", "true");
      markAppBooted();
      if (loaderRef.current) loaderRef.current.style.display = "none";
      window.dispatchEvent(new CustomEvent("hero-intro-start"));
      const frame = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(frame);
    }

    const tl = gsap.timeline({
      onComplete: () => {
        markAppBooted();
        setDone(true);
      },
    });

    tl.to(".loader__bar", {
      scaleX: 1,
      duration: 0.65,
      ease: "power2.inOut",
    })
      .add(() => {
        document.body.classList.remove("is-loading");
        document.documentElement.setAttribute("data-hero-intro-fired", "true");
        markAppBooted();
        window.dispatchEvent(new CustomEvent("hero-intro-start"));
      })
      .to(
        ".loader__panel",
        {
          yPercent: -100,
          duration: 0.55,
          ease: "power3.inOut",
        },
        "-=0.05"
      )
      .to(
        ".loader__panel",
        {
          opacity: 0,
          duration: 0.12,
        },
        "-=0.12"
      );

    return () => {
      tl.kill();
      document.body.classList.remove("is-loading");
    };
  }, [skippedOnBoot]);

  if (skippedOnBoot || done) return null;

  return (
    <div className="loader" ref={loaderRef} aria-hidden="true">
      <div className="loader__panel">
        <div className="loader__logo">BrightCommunications</div>
        <div className="loader__bar-wrap">
          <div className="loader__bar" />
        </div>
      </div>
    </div>
  );
}
