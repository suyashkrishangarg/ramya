"use client";

/*
  every moving thing on the public site, driven from one place by data attributes:
    data-reveal        fades/builds in when scrolled into view (.is-in); data-stagger children get --i
    data-scramble      the text resolves out of random glyphs when revealed
    data-count         counts up to data-to (data-decimals, data-prefix, data-suffix)
    data-bar           an XP bar; gets .is-in so its --w width fills
    data-tilt          3D tilt toward the pointer, with a glare spot (--rx --ry --gx --gy)
    data-hero          pointer sets --px --py; scroll sets --hs (0..1) for the island to sink and turn
    data-scrub         sticky section: --p (0..1) and data-step from how far it has been scrolled
    data-parallax      moves at a fraction of scroll speed
    data-term          a terminal whose [data-ln] lines print one by one; [data-typed] lines type out
    data-copy          copies the text of the element named by its value
    data-fireflies     a canvas of drifting, glowing pixels
  plus the top scroll bar (--scroll on <html>), the nav's scrolled state, the mobile menu, and the
  block-break burst on click. With reduced motion everything lands in its end state at once.
*/

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const GLYPHS = "#%&*+=<>/\\[]{}01▖▗▘▝▚▞█▓▒░";
const BURST = ["#5fbf4a", "#9be36b", "#3aa0d8", "#7fd3ff", "#fbfaf4", "#0e120d"];

export function PixelFX() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: Window, e: K, f: (ev: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      t.addEventListener(e, f, o);
      cleanups.push(() => t.removeEventListener(e, f));
    };

    /* ---------- stagger indices ---------- */
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((el) => {
      Array.from(el.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i)));
    });

    /* ---------- scramble ---------- */
    const scramble = (el: HTMLElement) => {
      const final = el.dataset.scrambleText ?? el.textContent ?? "";
      el.dataset.scrambleText = final;
      if (reduce) return;
      let frame = 0;
      const total = 18;
      const tick = () => {
        frame++;
        const done = Math.floor((frame / total) * final.length);
        el.textContent = final
          .split("")
          .map((ch, i) => (i < done || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]))
          .join("");
        if (frame < total) requestAnimationFrame(tick);
        else el.textContent = final;
      };
      tick();
    };

    /* ---------- count up ---------- */
    const count = (el: HTMLElement) => {
      const to = parseFloat(el.dataset.to ?? "0");
      const dec = parseInt(el.dataset.decimals ?? "0", 10);
      const pre = el.dataset.prefix ?? "";
      const suf = el.dataset.suffix ?? "";
      const fmt = (v: number) => pre + v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
      if (reduce) {
        el.textContent = fmt(to);
        return;
      }
      const t0 = performance.now();
      const dur = 1400;
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / dur);
        // stepped easing: the number clicks up in chunky frames
        const e = Math.round((1 - Math.pow(1 - k, 3)) * 24) / 24;
        el.textContent = fmt(to * e);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    /* ---------- terminals ---------- */
    const runTerm = (el: HTMLElement) => {
      const lines = Array.from(el.querySelectorAll<HTMLElement>("[data-ln]"));
      if (reduce) {
        lines.forEach((l) => l.classList.add("is-on"));
        return;
      }
      let delay = 200;
      const timers: number[] = [];
      lines.forEach((l) => {
        const typed = l.querySelector<HTMLElement>("[data-typed]");
        const wait = parseInt(l.dataset.ln || "0", 10) || 0;
        delay += wait;
        timers.push(
          window.setTimeout(() => {
            l.classList.add("is-on");
            if (typed) {
              const text = typed.dataset.typedText ?? typed.textContent ?? "";
              typed.dataset.typedText = text;
              typed.textContent = "";
              let i = 0;
              const iv = window.setInterval(() => {
                typed.textContent = text.slice(0, ++i);
                if (i >= text.length) window.clearInterval(iv);
              }, 38);
              timers.push(iv);
            }
          }, delay),
        );
        delay += typed ? (typed.textContent?.length ?? 10) * 38 + 260 : 170;
      });
      cleanups.push(() => timers.forEach((t) => (window.clearTimeout(t), window.clearInterval(t))));
    };

    /* ---------- reveal observer ---------- */
    const revealTargets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal],[data-scramble],[data-count],[data-bar],[data-term],[data-stagger]"),
    );
    const pending = new Set<HTMLElement>(revealTargets);
    const revealEl = (el: HTMLElement) => {
      if (!pending.has(el)) return;
      pending.delete(el);
      io.unobserve(el);
      el.classList.add("is-in");
      if (el.hasAttribute("data-scramble")) scramble(el);
      if (el.hasAttribute("data-count")) count(el);
      if (el.hasAttribute("data-term")) runTerm(el);
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          revealEl(en.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -2% 0px", threshold: 0.01 },
    );
    revealTargets.forEach((el) => io.observe(el));
    const sweepReveals = () => {
      const limit = window.innerHeight * 0.98;
      for (const el of Array.from(pending)) {
        const r = el.getBoundingClientRect();
        if (r.top < limit) revealEl(el);
      }
    };
    sweepReveals();
    cleanups.push(() => io.disconnect());

    /* ---------- tilt ---------- */
    if (fine && !reduce) {
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const max = parseFloat(el.dataset.tilt || "10");
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          el.style.setProperty("--ry", `${(x - 0.5) * max * 2}deg`);
          el.style.setProperty("--rx", `${(0.5 - y) * max * 2}deg`);
          el.style.setProperty("--gx", `${x * 100}%`);
          el.style.setProperty("--gy", `${y * 100}%`);
          el.classList.add("is-tilt");
        };
        const leave = () => {
          el.style.setProperty("--rx", "0deg");
          el.style.setProperty("--ry", "0deg");
          el.classList.remove("is-tilt");
        };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerleave", leave);
        });
      });
    }

    /* ---------- hero pointer ---------- */
    const hero = document.querySelector<HTMLElement>("[data-hero]");
    if (hero && fine && !reduce) {
      on(window, "pointermove", (e) => {
        hero.style.setProperty("--px", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        hero.style.setProperty("--py", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    }

    /* ---------- scroll-linked: progress, nav, hero sink, scrub, parallax ---------- */
    const nav = document.querySelector<HTMLElement>(".px-nav");
    const scrubs = Array.from(document.querySelectorAll<HTMLElement>("[data-scrub]"));
    const paras = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    let ticking = false;
    const onScroll = () => {
      ticking = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      root.style.setProperty("--scroll", max > 0 ? (y / max).toFixed(4) : "0");
      sweepReveals();
      nav?.classList.toggle("is-scrolled", y > 24);
      if (hero) hero.style.setProperty("--hs", Math.min(1, y / (vh * 0.9)).toFixed(3));
      for (const s of scrubs) {
        const r = s.getBoundingClientRect();
        const span = r.height - vh;
        // a tall sticky section scrubs while pinned; a short block scrubs as it rises into view
        const raw = span > 0 ? -r.top / span : (vh - r.top) / (vh * 0.7);
        const p = Math.min(1, Math.max(0, raw));
        s.style.setProperty("--p", p.toFixed(4));
        const steps = parseInt(s.dataset.scrub || "1", 10);
        s.dataset.step = String(Math.min(steps - 1, Math.floor(p * steps)));
      }
      if (!reduce)
        for (const el of paras) {
          const r = el.getBoundingClientRect();
          const k = parseFloat(el.dataset.parallax || "0.2");
          const off = (r.top + r.height / 2 - vh / 2) * k;
          el.style.transform = `translate3d(0, ${(-off).toFixed(1)}px, 0)`;
        }
    };
    on(window, "scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    }, { passive: true });
    on(window, "resize", onScroll);
    onScroll();

    /* ---------- mobile menu ---------- */
    const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
    if (toggle && nav) {
      const flip = () => {
        const open = toggle.getAttribute("aria-expanded") !== "true";
        toggle.setAttribute("aria-expanded", String(open));
        nav.classList.toggle("is-open", open);
      };
      const close = (e: Event) => {
        if ((e.target as HTMLElement).closest(".px-nav__menu a")) {
          toggle.setAttribute("aria-expanded", "false");
          nav.classList.remove("is-open");
        }
      };
      toggle.addEventListener("click", flip);
      nav.addEventListener("click", close);
      cleanups.push(() => {
        toggle.removeEventListener("click", flip);
        nav.removeEventListener("click", close);
      });
    }

    /* ---------- copy buttons ---------- */
    const copyClick = (e: Event) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-copy]");
      if (!btn) return;
      const src = document.getElementById(btn.dataset.copy || "");
      if (!src) return;
      navigator.clipboard?.writeText(src.innerText.trim()).then(() => {
        btn.classList.add("is-copied");
        const label = btn.textContent;
        btn.textContent = "Copied";
        window.setTimeout(() => {
          btn.classList.remove("is-copied");
          btn.textContent = label;
        }, 1400);
      });
    };
    document.addEventListener("click", copyClick);
    cleanups.push(() => document.removeEventListener("click", copyClick));

    /* ---------- block-break burst on click ---------- */
    if (!reduce) {
      const burst = (e: PointerEvent) => {
        if (e.button !== 0) return;
        const target = e.target as HTMLElement;
        if (target.closest("input, textarea, select, [data-no-burst]")) return;
        for (let i = 0; i < 9; i++) {
          const p = document.createElement("span");
          p.className = "px-burst";
          p.style.left = `${e.clientX}px`;
          p.style.top = `${e.clientY}px`;
          p.style.background = BURST[(Math.random() * BURST.length) | 0];
          document.body.appendChild(p);
          const a = Math.random() * Math.PI * 2;
          const d = 24 + Math.random() * 46;
          const anim = p.animate(
            [
              { transform: "translate(-50%,-50%)", opacity: 1 },
              {
                transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d + 30}px))`,
                opacity: 0,
              },
            ],
            { duration: 520 + Math.random() * 300, easing: "steps(7, end)" },
          );
          anim.onfinish = () => p.remove();
        }
      };
      on(window, "pointerdown", burst);
    }

    /* ---------- fireflies ---------- */
    document.querySelectorAll<HTMLCanvasElement>("canvas[data-fireflies]").forEach((cv) => {
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      const n = parseInt(cv.dataset.fireflies || "40", 10);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      let w = 0;
      let h = 0;
      const size = () => {
        w = cv.clientWidth;
        h = cv.clientHeight;
        cv.width = w * dpr;
        cv.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      size();
      const flies = Array.from({ length: n }, () => ({
        x: Math.random(),
        y: Math.random(),
        s: Math.random() < 0.25 ? 4 : 2,
        ph: Math.random() * Math.PI * 2,
        sp: 0.2 + Math.random() * 0.6,
        c: Math.random() < 0.6 ? "155,227,107" : "127,211,255",
      }));
      let raf = 0;
      let visible = true;
      const vis = new IntersectionObserver(([en]) => {
        visible = en.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(draw);
      });
      vis.observe(cv);
      function draw(t: number) {
        raf = 0;
        if (!w || !h) {
          if (visible && !reduce) raf = requestAnimationFrame(draw);
          return;
        }
        ctx!.clearRect(0, 0, w, h);
        for (const f of flies) {
          const tt = reduce ? 0 : t / 1000;
          const x = ((f.x + Math.sin(tt * 0.1 * f.sp + f.ph) * 0.04 + tt * 0.004 * f.sp) % 1) * w;
          const y = (f.y + Math.cos(tt * 0.15 * f.sp + f.ph) * 0.05) * h;
          const a = 0.25 + 0.75 * Math.abs(Math.sin(tt * f.sp + f.ph));
          const px = Math.round(x / 2) * 2;
          const py = Math.round(y / 2) * 2;
          ctx!.fillStyle = `rgba(${f.c},${(a * 0.18).toFixed(3)})`;
          ctx!.fillRect(px - f.s * 2, py - f.s * 2, f.s * 5, f.s * 5);
          ctx!.fillStyle = `rgba(${f.c},${a.toFixed(3)})`;
          ctx!.fillRect(px, py, f.s, f.s);
        }
        if (visible && !reduce) raf = requestAnimationFrame(draw);
      }
      raf = requestAnimationFrame(draw);
      const ro = new ResizeObserver(size);
      ro.observe(cv);
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        vis.disconnect();
        ro.disconnect();
      });
    });

    /* ---------- dithered glow: soft gradient blobs drawn as ordered-dither pixels ---------- */
    const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
    const TONES: Record<string, [number, number, number][]> = {
      moss: [[227, 240, 220], [169, 216, 143], [95, 191, 74]],
      sea: [[220, 235, 245], [143, 199, 232], [47, 143, 208]],
    };
    document.querySelectorAll<HTMLCanvasElement>("canvas[data-dither]").forEach((cv) => {
      const ctx = cv.getContext("2d");
      if (!ctx) return;
      const cell = parseInt(cv.dataset.dither || "6", 10);
      const blobs = [
        { x: 0.3, y: 0.18, r: 0.42, tone: "moss", ph: 0 },
        { x: 0.7, y: 0.22, r: 0.4, tone: "sea", ph: 2 },
        { x: 0.5, y: 0.0, r: 0.3, tone: "sea", ph: 4 },
      ];
      const ptr = { x: 0.5, y: 0.3, on: 0 };
      let w = 0;
      let h = 0;
      let img: ImageData | null = null;
      const size = () => {
        w = Math.max(8, Math.ceil(cv.clientWidth / cell));
        h = Math.max(8, Math.ceil(cv.clientHeight / cell));
        cv.width = w;
        cv.height = h;
        img = ctx.createImageData(w, h);
      };
      size();
      const move = (e: PointerEvent) => {
        const r = cv.getBoundingClientRect();
        ptr.x = (e.clientX - r.left) / r.width;
        ptr.y = (e.clientY - r.top) / r.height;
        ptr.on = 1;
      };
      if (fine && !reduce) cv.parentElement?.addEventListener("pointermove", move);
      let raf = 0;
      let last = 0;
      let visible = true;
      const vis = new IntersectionObserver(([en]) => {
        visible = en.isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(draw);
      });
      vis.observe(cv);
      function draw(t: number) {
        raf = 0;
        if (!img || !w || !h) {
          if (visible && !reduce) raf = requestAnimationFrame(draw);
          return;
        }
        if (t - last > 60 || last === 0) {
          last = t;
          const d = img!.data;
          const tt = reduce ? 0 : t / 1000;
          const bs = blobs.map((b) => ({
            x: b.x + Math.sin(tt * 0.18 + b.ph) * 0.08,
            y: b.y + Math.cos(tt * 0.14 + b.ph) * 0.06,
            r: b.r,
            tone: b.tone,
          }));
          if (ptr.on) bs.push({ x: ptr.x, y: ptr.y, r: 0.16, tone: "moss" });
          const aspect = w / h;
          for (let y = 0; y < h; y++) {
            const topFade = Math.min(1, y / Math.max(1, h * 0.14));
            for (let x = 0; x < w; x++) {
              let mossW = 0;
              let seaW = 0;
              let best = 0;
              for (const b of bs) {
                const dx = (x / w - b.x) * aspect;
                const dy = y / h - b.y;
                const v = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / (b.r * aspect * 0.92));
                const wv = v * v;
                if (b.tone === "moss") mossW += wv;
                else seaW += wv;
                if (v > best) best = v;
              }
              const total = mossW + seaW;
              const strength = Math.min(1, best * best * 2.6) * topFade;
              const threshold = BAYER[(y & 3) * 4 + (x & 3)];
              const lvl = Math.min(3, Math.floor(strength * 2.85 + threshold * 0.95));
              const i = (y * w + x) * 4;
              if (lvl <= 0 || total <= 0) {
                d[i + 3] = 0;
              } else {
                const mossRatio = mossW / total;
                const tone = mossRatio + (threshold - 0.5) * 0.28 >= 0.5 ? "moss" : "sea";
                const c = TONES[tone][lvl - 1];
                d[i] = c[0];
                d[i + 1] = c[1];
                d[i + 2] = c[2];
                d[i + 3] = 255;
              }
            }
          }
          ctx!.putImageData(img!, 0, 0);
        }
        if (visible && !reduce) raf = requestAnimationFrame(draw);
      }
      raf = requestAnimationFrame(draw);
      const ro = new ResizeObserver(size);
      ro.observe(cv);
      cleanups.push(() => {
        cancelAnimationFrame(raf);
        vis.disconnect();
        ro.disconnect();
        cv.parentElement?.removeEventListener("pointermove", move);
      });
    });

    /* ---------- accordions: numbered panels, one open; they cycle until someone touches them ---------- */
    document.querySelectorAll<HTMLElement>("[data-acc]").forEach((acc) => {
      const items = Array.from(acc.querySelectorAll<HTMLElement>("[data-acc-item]"));
      let cur = Math.max(0, items.findIndex((i) => i.classList.contains("is-open")));
      let auto = !reduce;
      const open = (n: number) => {
        cur = n;
        items.forEach((it, i) => {
          it.classList.toggle("is-open", i === n);
          it.querySelector("[data-acc-btn]")?.setAttribute("aria-expanded", String(i === n));
        });
      };
      const stop = () => (auto = false);
      items.forEach((it, i) => {
        const btn = it.querySelector<HTMLElement>("[data-acc-btn]");
        const go = () => {
          stop();
          open(i);
        };
        btn?.addEventListener("click", go);
        if (fine) it.addEventListener("pointerenter", go);
        cleanups.push(() => {
          btn?.removeEventListener("click", go);
          it.removeEventListener("pointerenter", go);
        });
      });
      const iv = window.setInterval(() => auto && open((cur + 1) % items.length), 6500);
      cleanups.push(() => window.clearInterval(iv));
    });

    /* ---------- interactive Day / Night split slider ---------- */
    document.querySelectorAll<HTMLElement>("[data-split-frame]").forEach((frame) => {
      const range = frame.querySelector<HTMLInputElement>("[data-split-range]");
      const setPct = (pct: number) => {
        const clamped = Math.min(94, Math.max(6, pct));
        frame.style.setProperty("--split", `${clamped.toFixed(2)}%`);
        if (range) range.value = String(Math.round(clamped));
      };
      const onInput = () => {
        if (range) setPct(parseFloat(range.value));
      };
      let dragging = false;
      const moveFromEvent = (e: PointerEvent) => {
        const r = frame.getBoundingClientRect();
        if (r.width > 0) setPct(((e.clientX - r.left) / r.width) * 100);
      };
      const onDown = (e: PointerEvent) => {
        if (e.button !== 0 || (e.target as HTMLElement).closest("input")) return;
        dragging = true;
        frame.setPointerCapture?.(e.pointerId);
        moveFromEvent(e);
      };
      const onMove = (e: PointerEvent) => {
        if (!dragging) return;
        moveFromEvent(e);
      };
      const onUp = () => {
        dragging = false;
      };
      range?.addEventListener("input", onInput);
      frame.addEventListener("pointerdown", onDown);
      frame.addEventListener("pointermove", onMove);
      frame.addEventListener("pointerup", onUp);
      frame.addEventListener("pointercancel", onUp);
      cleanups.push(() => {
        range?.removeEventListener("input", onInput);
        frame.removeEventListener("pointerdown", onDown);
        frame.removeEventListener("pointermove", onMove);
        frame.removeEventListener("pointerup", onUp);
        frame.removeEventListener("pointercancel", onUp);
      });
    });

    return () => cleanups.forEach((f) => f());
  }, [pathname]);

  return null;
}
