import React, { useEffect, useRef, useState } from "react";

type Props = {
  isOpen: boolean;
  durationMs?: number;
  children: React.ReactNode;
};

export default function Collapse({ isOpen, durationMs = 260, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(isOpen);

  // Mount when opening so we can animate in
  useEffect(() => {
    if (isOpen) setMounted(true);
  }, [isOpen]);

  useEffect(() => {
    const el = ref.current;
    // Ensure DOM exists before animating; wait until mounted
    if (!el || !mounted) return;

    const transition = `height ${durationMs}ms ease, opacity ${durationMs}ms ease, transform ${durationMs}ms ease`;

    if (isOpen) {
      // Prepare for expand
      el.style.willChange = "height, opacity, transform";
      el.style.display = "block";
      el.style.overflow = "hidden";
      el.style.height = "0px";
      el.style.opacity = "0";
      el.style.transform = "translateY(-6px)";
      // Force reflow
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      el.offsetHeight;
      el.style.transition = transition;
      el.style.height = `${el.scrollHeight}px`;
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
      const onEnd = (ev: TransitionEvent) => {
        if (ev.target !== el || ev.propertyName !== "height") return;
        el.style.transition = "";
        el.style.height = "auto";
        el.style.overflow = "";
        el.style.willChange = "";
      };
      el.addEventListener("transitionend", onEnd as any, { once: true } as any);
    } else {
      // Prepare for collapse
      el.style.willChange = "height, opacity, transform";
      const startHeight = el.scrollHeight;
      el.style.overflow = "hidden";
      el.style.height = `${startHeight}px`;
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
      // Force reflow
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      el.offsetHeight;
      el.style.transition = transition;
      el.style.height = "0px";
      el.style.opacity = "0";
      el.style.transform = "translateY(-6px)";
      const onEnd = (ev: TransitionEvent) => {
        if (ev.target !== el || ev.propertyName !== "height") return;
        el.style.transition = "";
        el.style.willChange = "";
        setMounted(false);
      };
      el.addEventListener("transitionend", onEnd as any, { once: true } as any);
    }
  }, [isOpen, durationMs, mounted]);

  if (!mounted) return null;

  return (
    <div
      ref={ref}
      style={{ height: 0, opacity: 0, transform: "translateY(-6px)", paddingTop: 8 }}
      aria-hidden={!isOpen}
    >
      {children}
    </div>
  );
}
