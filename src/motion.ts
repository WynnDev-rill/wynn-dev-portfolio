import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);
const motion = "(prefers-reduced-motion: no-preference)";
let wheel: Lenis | undefined;
export function jump(y: number) {
  if (wheel) {
    wheel.resize();
    wheel.scrollTo(y, { immediate: true, force: true });
  } else window.scrollTo({ top: y, behavior: "instant" });
}

export function useScrolling() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(motion + " and (pointer:fine)", () => {
      const lenis = new Lenis({
        lerp: 0.13,
        smoothWheel: true,
        syncTouch: false,
        stopInertiaOnNavigate: true,
      });
      wheel = lenis;
      const frame = (s: number) => lenis.raf(s * 1000);
      gsap.ticker.add(frame);
      lenis.on("scroll", ScrollTrigger.update);
      return () => {
        gsap.ticker.remove(frame);
        lenis.destroy();
        wheel = undefined;
      };
    });
    return () => mm.revert();
  }, []);
}

export function useScene(path: string) {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(motion, () => {
      if (path === "/") {
        gsap.to(".land", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
        gsap.to(".headline", {
          "--shift": (i: number) => (i ? "-6%" : "5%"),
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "75% top",
            scrub: true,
          },
        });
        if (
          document.querySelector(".sectionTitle")!.getBoundingClientRect().top >
          innerHeight * 0.6
        )
          gsap.from(".glyph", {
            yPercent: 95,
            rotation: 12,
            scale: 0.72,
            opacity: 0,
            stagger: 0.032,
            ease: "power2.out",
            scrollTrigger: {
              trigger: ".sectionTitle",
              start: "top 98%",
              once: true,
            },
          });
      }
      const blocks = gsap.utils.toArray<HTMLElement>(
        ".about>div,.story>div,.story aside,footer h2",
      );
      for (const el of blocks) {
        if (el.getBoundingClientRect().top < innerHeight * 0.93) continue;
        gsap.from(el, {
          y: 32,
          autoAlpha: 0,
          duration: 0.72,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 98%", once: true },
        });
      }
    });
    return () => mm.revert();
  }, [path]);
}

export function useGallery(list: boolean) {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(motion, () => {
      const cards = gsap.utils.toArray<HTMLElement>(".project");
      const observer = new IntersectionObserver(
        (entries) => {
          let delay = 0;
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const card = entry.target;
            observer.unobserve(card);
            if (card.getBoundingClientRect().top < 0) continue;
            card.animate(
              [
                {
                  clipPath: "inset(0 0 100% 0 round 16px)",
                  translate: "0 28px",
                },
                { clipPath: "inset(0 0 0% 0 round 0px)", translate: "0 0" },
              ],
              {
                duration: list ? 420 : 760,
                delay,
                easing: "cubic-bezier(.2,.76,.2,1)",
                fill: "backwards",
              },
            );
            delay += 65;
          }
        },
        { threshold: 0 },
      );
      for (const card of cards)
        if (card.getBoundingClientRect().top >= innerHeight)
          observer.observe(card);
      return () => {
        observer.disconnect();
        cards.forEach((c) => c.getAnimations().forEach((a) => a.cancel()));
      };
    });
    return () => mm.revert();
  }, [list]);
}
