import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const children = el.querySelectorAll("[data-reveal]");
    const targets = children.length > 0 ? children : [el];

    gsap.set(targets, { y: 60, opacity: 0 });

    const triggers: ScrollTrigger[] = [];

    targets.forEach((target, i) => {
      const st = ScrollTrigger.create({
        trigger: target,
        start: "top 85%",
        once: true,
        onEnter: () => {
          gsap.to(target, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay: i * 0.1,
            ease: "power3.out",
          });
        },
      });
      triggers.push(st);
    });

    return () => {
      triggers.forEach((st) => st.kill());
    };
  }, []);

  return ref;
}

export function useCountUp(
  targetValue: number,
  suffix: string = "",
  duration: number = 2
) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;

        const obj = { val: 0 };
        gsap.to(obj, {
          val: targetValue,
          duration,
          ease: "power2.out",
          onUpdate: () => {
            if (el) {
              el.textContent = Math.round(obj.val) + suffix;
            }
          },
        });
      },
    });

    return () => st.kill();
  }, [targetValue, suffix, duration]);

  return ref;
}
