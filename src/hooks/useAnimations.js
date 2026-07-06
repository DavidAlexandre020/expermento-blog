import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const REVEAL_HOME = [
  ".brand-grid .tile",
  ".section-intro",
  ".instrumental-bar",
  ".stat-item",
  ".featured-episode",
  ".ep-card",
  ".listeners-intro",
  ".testimonial",
  ".newsletter-hero .newsletter-inner",
].join(", ");

const REVEAL_PAGES = [
  ".page-reveal",
  ".episode-list-page__item",
  ".archive-year",
  ".community-card",
  ".page-prose > *",
  ".contact-grid > *",
].join(", ");

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function useAnimations() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.documentElement.classList.remove("motion-reduced");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      document.documentElement.classList.add("motion-reduced");
      return;
    }

    const isHome = pathname === "/";
    const revealSelector = isHome ? REVEAL_HOME : REVEAL_PAGES;

    const hero = document.querySelector(".hero-content");
    if (hero) {
      hero.querySelectorAll("h1, p, .btn-pill").forEach((el, i) => {
        el.classList.add("animate-on-load");
        el.style.animationDelay = `${i * 0.12}s`;
      });
    }

    document.querySelectorAll(".brand-grid .tile").forEach((tile, i) => {
      tile.classList.add("animate-reveal");
      tile.dataset.delay = String((i % 5) * 0.05 + Math.floor(i / 5) * 0.07);
    });

    const revealElements = document.querySelectorAll(revealSelector);
    revealElements.forEach((el) => el.classList.add("animate-reveal"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.style.transitionDelay = `${el.dataset.delay || "0"}s`;
          el.classList.add("is-visible");
          observer.unobserve(el);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );
    const revealInView = (el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        el.style.transitionDelay = `${el.dataset.delay || "0"}s`;
        el.classList.add("is-visible");
        observer.unobserve(el);
        return true;
      }
      return false;
    };

    revealElements.forEach((el) => {
      observer.observe(el);
      revealInView(el);
    });

    const header = document.querySelector(".site-header");
    let headerTicking = false;
    const onHeaderScroll = () => {
      if (!header || headerTicking) return;
      headerTicking = true;
      requestAnimationFrame(() => {
        header.classList.toggle("is-scrolled", window.scrollY > 16);
        headerTicking = false;
      });
    };
    window.addEventListener("scroll", onHeaderScroll, { passive: true });
    onHeaderScroll();

    const heroSection = document.querySelector(".hero");
    let parallaxTicking = false;
    const onParallax = () => {
      if (!heroSection || parallaxTicking) return;
      parallaxTicking = true;
      requestAnimationFrame(() => {
        const rect = heroSection.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          heroSection.style.backgroundPosition = `center ${rect.top * 0.18}px`;
        }
        parallaxTicking = false;
      });
    };
    if (heroSection) {
      window.addEventListener("scroll", onParallax, { passive: true });
    }

    const portraitCleanups = [];
    document.querySelectorAll(".tile--portrait").forEach((tile) => {
      const img = tile.querySelector("img");
      if (!img) return;
      const onEnter = () => {
        img.style.transform = "scale(1.05)";
      };
      const onLeave = () => {
        img.style.transform = "";
      };
      tile.addEventListener("mouseenter", onEnter);
      tile.addEventListener("mouseleave", onLeave);
      portraitCleanups.push(() => {
        tile.removeEventListener("mouseenter", onEnter);
        tile.removeEventListener("mouseleave", onLeave);
      });
    });

    const buttonCleanups = [];
    document.querySelectorAll(".btn-pill, .header-action-btn").forEach((btn) => {
      const onDown = () => btn.classList.add("is-pressed");
      const onUp = () => btn.classList.remove("is-pressed");
      btn.addEventListener("mousedown", onDown);
      btn.addEventListener("mouseup", onUp);
      btn.addEventListener("mouseleave", onUp);
      buttonCleanups.push(() => {
        btn.removeEventListener("mousedown", onDown);
        btn.removeEventListener("mouseup", onUp);
        btn.removeEventListener("mouseleave", onUp);
      });
    });

    document
      .querySelector(".featured-actions .icon-circle[aria-label='Play']")
      ?.classList.add("pulse-play");

    const wrap = document.querySelector(".search-wrap");
    const input = document.getElementById("site-search");
    const onFocus = () => wrap?.classList.add("is-focused");
    const onBlur = () => wrap?.classList.remove("is-focused");
    input?.addEventListener("focus", onFocus);
    input?.addEventListener("blur", onBlur);

    const statCleanups = [];
    document.querySelectorAll(".stat-item").forEach((item) => {
      const onEnter = () => {
        item.style.transform = "translateY(-3px)";
      };
      const onLeave = () => {
        item.style.transform = "";
      };
      item.addEventListener("mouseenter", onEnter);
      item.addEventListener("mouseleave", onLeave);
      statCleanups.push(() => {
        item.removeEventListener("mouseenter", onEnter);
        item.removeEventListener("mouseleave", onLeave);
      });
    });

    const cardCleanups = [];
    document.querySelectorAll(".ep-card").forEach((card) => {
      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg) translateY(-3px)`;
        card.style.transition = `transform 0.15s ${EASE}`;
      };
      const onLeave = () => {
        card.style.transform = "";
        card.style.transition = `transform 0.45s ${EASE}`;
      };
      card.addEventListener("mousemove", onMove);
      card.addEventListener("mouseleave", onLeave);
      cardCleanups.push(() => {
        card.removeEventListener("mousemove", onMove);
        card.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onHeaderScroll);
      if (heroSection) window.removeEventListener("scroll", onParallax);
      input?.removeEventListener("focus", onFocus);
      input?.removeEventListener("blur", onBlur);
      portraitCleanups.forEach((fn) => fn());
      buttonCleanups.forEach((fn) => fn());
      statCleanups.forEach((fn) => fn());
      cardCleanups.forEach((fn) => fn());
      document.querySelectorAll(".animate-reveal, .animate-on-load").forEach((el) => {
        el.classList.remove("animate-reveal", "is-visible", "animate-on-load");
        el.style.transitionDelay = "";
        el.style.animationDelay = "";
      });
    };
  }, [pathname]);
}
