import { useEffect } from "react";

/**
 * Quiet scroll-reveal animations. Elements fade up once when they enter the
 * viewport; the career bars grow in; the hero diagram lines draw in.
 * Skipped entirely when the visitor prefers reduced motion.
 */
export function useMotion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const root = document.documentElement;
    root.classList.add("motion");

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const reveal = (els: Element[], stagger = true) =>
      els.forEach((el, i) => {
        if (el.classList.contains("rv")) return;
        el.classList.add("rv");
        (el as HTMLElement).style.setProperty("--d", String(stagger ? Math.min(i, 8) : 0));
        io.observe(el);
      });
    const all = (sel: string) => [...document.querySelectorAll(sel)];

    reveal(all(".hero h1, .hero .lead, .hero .cta, .hero .facts, .hero .art"));
    all(".art svg path").forEach((p) => {
      const path = p as SVGPathElement;
      const len = Math.ceil(path.getTotalLength());
      path.classList.add("draw");
      path.style.setProperty("--len", String(len));
      path.style.strokeDasharray = String(len);
    });
    all(".sec-h").forEach((h) => reveal([h]));
    reveal(all(".filters"));
    reveal(all(".skills > div"));
    reveal(all(".cert"));
    reveal(all(".rec"));
    reveal(all(".contact > *"));

    const tl = document.getElementById("tl");
    if (tl) {
      tl.querySelectorAll(".bar").forEach((b, i) => (b as HTMLElement).style.setProperty("--d", String(i)));
      io.observe(tl);
    }

    // Project cards, including the ones the filters render later
    const grid = document.getElementById("cases");
    const cards = () =>
      grid?.querySelectorAll(".case:not(.rv)").forEach((c, i) => {
        c.classList.add("rv");
        (c as HTMLElement).style.setProperty("--d", String(i % 3));
        io.observe(c);
      });
    cards();
    const mo = new MutationObserver(cards);
    if (grid) mo.observe(grid, { childList: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove("motion");
    };
  }, []);
}
