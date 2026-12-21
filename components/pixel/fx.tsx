"use client";

/*
  the effects engine of the public site. One component, mounted once in the site layout, that wakes
  up whatever the page marks with data attributes and re-reads the page on every navigation.

  [data-scene="day|golden"] canvas    the afternoon world (components/pixel/world.ts: DayScene)
  [data-scene="dusk"] canvas          the evening world in the footer, with fireflies
  .px-leaves canvas + [data-morph]     the leaf layer, and where leaves gather ("chip", "cycle" lists)
  [data-fx]                            how a block arrives when it scrolls into view: dissolve,
                                       drop (word by word), type, pop, rise
  [data-stagger]                       numbers its children so they arrive one after another
  [data-count] [data-bar] [data-term]  count-ups, health bars and terminals that play once in view
  [data-tilt]                          3D tilt with a moving glare under the pointer
  [data-copy] [data-nav-toggle]        copy buttons and the small-screen menu

  Everything that moves stops for prefers-reduced-motion, and each loop sleeps while off screen.
*/
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { CELL, DayScene, DuskScene, LeafField } from "./world";

export function PixelFX() {
  const path = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 760px)").matches;
    const offs: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: K, f: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      window.addEventListener(t, f, o);
      offs.push(() => window.removeEventListener(t, f));
    };
    const display = getComputedStyle(root).getPropertyValue("--f-display").trim() || "sans-serif";
    let leaves: LeafField | null = null;
    let alive = true;
    offs.push(() => (alive = false));

    /* ---------- arrivals ---------- */
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach((p) =>
      Array.from(p.children).forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i))),
    );
    const arrive = (el: Element) => {
      el.classList.add("is-in");
      const h = el as HTMLElement;
      if (h.dataset.count !== undefined) countUp(h);
      if (h.dataset.term !== undefined) playTerm(h);
    };
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { arrive(e.target); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
    document.querySelectorAll("[data-fx],[data-stagger],[data-count],[data-bar],[data-term]").forEach((el) => {
      if (reduce) arrive(el);
      else io.observe(el);
    });
    offs.push(() => io.disconnect());

    function countUp(el: HTMLElement) {
      const to = parseFloat(el.dataset.count || "0"), dec = parseInt(el.dataset.dec || "0", 10);
      const pre = el.dataset.pre || "", suf = el.dataset.suf || "";
      if (reduce) { el.textContent = pre + to.toFixed(dec) + suf; return; }
      const t0 = performance.now(), dur = 1100;
      const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        // the last digits flicker like a score counter before they settle
        const v = k < 1 ? to * e + (Math.random() - 0.5) * to * 0.04 * (1 - k) : to;
        el.textContent = pre + Math.max(0, v).toFixed(dec) + suf;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }

    function playTerm(el: HTMLElement) {
      const lines = Array.from(el.querySelectorAll<HTMLElement>("[data-ln]"));
      if (reduce) { lines.forEach((l) => l.classList.add("is-on")); return; }
      let i = 0;
      const next = () => {
        const l = lines[i++];
        if (!l) return;
        l.classList.add("is-on");
        const typed = l.querySelector<HTMLElement>("[data-typed]");
        if (typed) {
          const full = typed.dataset.typed || "";
          let n = 0;
          typed.textContent = "";
          const ty = window.setInterval(() => {
            typed.textContent = full.slice(0, ++n);
            if (n >= full.length) { window.clearInterval(ty); window.setTimeout(next, 260); }
          }, 34);
          offs.push(() => window.clearInterval(ty));
        } else window.setTimeout(next, parseInt(l.dataset.ln || "", 10) || 420);
      };
      next();
    }

    /* ---------- the nav ---------- */
    const nav = document.querySelector<HTMLElement>(".px-nav");
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY, max = root.scrollHeight - window.innerHeight;
      nav?.classList.toggle("is-scrolled", y > 24);
      root.style.setProperty("--scroll", String(max > 0 ? y / max : 0));
      leaves?.scrolled(y - lastY);
      lastY = y;
    };
    on("scroll", onScroll, { passive: true });
    onScroll();
    const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
    if (toggle && nav) {
      const flip = () => {
        const open = !nav.classList.contains("is-open");
        nav.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
      };
      toggle.addEventListener("click", flip);
      offs.push(() => toggle.removeEventListener("click", flip));
    }

    /* ---------- copy buttons ---------- */
    document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((b) => {
      const f = async () => {
        const src = document.getElementById(b.dataset.copy || "");
        if (!src) return;
        try {
          await navigator.clipboard.writeText(src.textContent || "");
          b.textContent = "Copied";
          b.classList.add("is-copied");
          window.setTimeout(() => { b.textContent = "Copy"; b.classList.remove("is-copied"); }, 1600);
        } catch { /* the clipboard can be refused; the text stays selectable */ }
      };
      b.addEventListener("click", f);
      offs.push(() => b.removeEventListener("click", f));
    });

    /* ---------- tilt with glare ---------- */
    if (!reduce && window.matchMedia("(hover: hover)").matches) {
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const max = parseFloat(el.dataset.tilt || "6");
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          el.style.setProperty("--ry", `${(x - 0.5) * max * 2}deg`);
          el.style.setProperty("--rx", `${(0.5 - y) * max * 2}deg`);
          el.style.setProperty("--gx", `${x * 100}%`);
          el.style.setProperty("--gy", `${y * 100}%`);
          el.classList.add("is-tilt");
        };
        const leave = () => { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); el.classList.remove("is-tilt"); };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerleave", leave);
        offs.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); });
      });
    }

    /* ---------- the worlds ---------- */
    type Live = { el: HTMLElement; draw: (t: number, moving: boolean) => void; visible: boolean };
    const live: Live[] = [];
    const vis = new IntersectionObserver((es) => es.forEach((e) => {
      const l = live.find((x) => x.el === e.target);
      if (l) l.visible = e.isIntersecting;
    }));
    offs.push(() => vis.disconnect());

    document.querySelectorAll<HTMLCanvasElement>("canvas[data-scene]").forEach((cv) => {
      const kind = cv.dataset.scene;
      const host = cv.parentElement as HTMLElement;
      if (kind === "dusk") {
        const s = new DuskScene(cv);
        s.resize();
        const gatherers = document.querySelectorAll<HTMLElement>("[data-gather]");
        const g1 = () => (s.gather = true), g0 = () => (s.gather = false);
        gatherers.forEach((b) => { b.addEventListener("pointerenter", g1); b.addEventListener("pointerleave", g0); b.addEventListener("focus", g1); b.addEventListener("blur", g0); });
        offs.push(() => gatherers.forEach((b) => { b.removeEventListener("pointerenter", g1); b.removeEventListener("pointerleave", g0); b.removeEventListener("focus", g1); b.removeEventListener("blur", g0); }));
        // a card can ask its own scene's fireflies to gather while the pointer is on it
        const self = cv.closest<HTMLElement>("[data-gather-self]");
        if (self) {
          self.addEventListener("pointerenter", g1); self.addEventListener("pointerleave", g0);
          offs.push(() => { self.removeEventListener("pointerenter", g1); self.removeEventListener("pointerleave", g0); });
        }
        const pm = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); s.pointer = { x: (e.clientX - r.left) / CELL, y: (e.clientY - r.top) / CELL }; };
        host.addEventListener("pointermove", pm);
        offs.push(() => host.removeEventListener("pointermove", pm));
        live.push({ el: cv, draw: (t, m) => s.draw(t, m), visible: true });
        const ro = new ResizeObserver(() => s.resize());
        ro.observe(cv);
        offs.push(() => ro.disconnect());
      } else {
        const s = new DayScene(cv, kind === "golden");
        s.resize();
        const pm = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); s.pointer = { x: (e.clientX - r.left) / CELL, y: (e.clientY - r.top) / CELL }; };
        host.addEventListener("pointermove", pm);
        offs.push(() => host.removeEventListener("pointermove", pm));
        live.push({
          el: cv,
          draw: (t, m) => {
            const r = host.getBoundingClientRect();
            s.progress = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height * 0.8)));
            s.draw(t, m);
          },
          visible: true,
        });
        const ro = new ResizeObserver(() => s.resize());
        ro.observe(cv);
        offs.push(() => ro.disconnect());
      }
      vis.observe(cv);
    });

    const leafCv = document.querySelector<HTMLCanvasElement>(".px-leaves");
    if (leafCv && !reduce) {
      const anchors = Array.from(document.querySelectorAll<HTMLElement>("[data-morph]")).map((el) => ({
        el,
        shapes: (el.dataset.morph || "mark").split(","),
        tone: el.dataset.tone || "mix",
      }));
      leaves = new LeafField(leafCv, anchors, small ? 16 : 34);
      leaves.font = display;
      leaves.resize();
      on("resize", () => leaves?.resize());
      on("pointermove", (e) => { if (leaves) leaves.pointer = { x: e.clientX / CELL, y: e.clientY / CELL }; }, { passive: true });
      on("pointerdown", (e) => {
        const t = e.target as HTMLElement;
        if (t.closest("a,button,summary,label")) leaves?.burst(e.clientX, e.clientY);
      });
    }

    let raf = 0;
    if (reduce) {
      live.forEach((l) => l.draw(0, false));
    } else {
      const loop = (t: number) => {
        raf = requestAnimationFrame(loop);
        for (const l of live) if (l.visible) l.draw(t, true);
        leaves?.frame(t);
        // keep the leaves off real screenshots, so they stay readable
        if (leaves && leafCv) {
          const ctx = leafCv.getContext("2d");
          const k = leafCv.width / window.innerWidth;
          if (ctx) document.querySelectorAll<HTMLElement>("[data-noleaf]").forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.bottom > 0 && r.top < window.innerHeight) ctx.clearRect(Math.floor(r.left * k), Math.floor(r.top * k), Math.ceil(r.width * k) + 1, Math.ceil(r.height * k) + 1);
          });
        }
      };
      // fonts first, so the leaves can spell with the pixel face
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { if (alive) raf = requestAnimationFrame(loop); });
    }
    offs.push(() => cancelAnimationFrame(raf));

    return () => offs.forEach((f) => f());
  }, [path]);
  return null;
}
