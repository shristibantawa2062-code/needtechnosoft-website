import { useEffect } from "react";

export const useFadeIn = () => {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in");

    const revealIfNear = (el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 200 && rect.bottom > -200) {
        el.classList.add("visible");
        return true;
      }
      return false;
    };

    const remaining = [];
    els.forEach((el) => {
      if (!revealIfNear(el)) remaining.push(el);
    });

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0, rootMargin: "200px 0px 200px 0px" }
    );
    remaining.forEach((el) => io.observe(el));

    const fallback = setTimeout(() => {
      document.querySelectorAll(".fade-in:not(.visible)").forEach((el) => el.classList.add("visible"));
    }, 1500);

    return () => { io.disconnect(); clearTimeout(fallback); };
  }, []);
};
