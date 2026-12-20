/*
  the taste kit's <head>, shared by the public site's layout and the app pages' layout
  (signup, profile, chat, admin). `layered` puts system.css in the "kit" cascade layer, under
  Tailwind's theme and utilities (app/globals.css declares the order), so the app pages'
  Tailwind classes win over the kit's element rules while the kit still draws nav, footer,
  buttons and forms.
*/

// the hero's entrance and the moments' guard, before the first paint (motion.md, moments.md)
const HEAD_SCRIPT =
  "var d=document.documentElement;d.classList.add('m-enter');setTimeout(function(){d.classList.add('m-enter-done')},700);" +
  "d.classList.add('mo-js');setTimeout(function(){d.classList.add('mo-safe')},2500);";

// the pixel site's palette (app/(site)/pixel.css): night soil, bone, moss green, water blue
const PALETTE = `:root {
  --p-bg: #0b0f0a; --p-surface: #172016; --p-ink: #eef2e6; --p-muted: #a8b3a3;
  --p-accent: #5fbf4a; --p-accent-ink: #0b0f0a; --p-action: #5fbf4a; --p-action-ink: #0b0f0a;
  --p-inv-bg: #eef2e6; --p-inv-surface: #dfe6d4; --p-inv-ink: #0b0f0a; --p-inv-muted: #4f5a4b;
  --p-inv-accent: #1f5f8f; --p-inv-accent-ink: #eef2e6; --p-inv-action: #2f7a33; --p-inv-action-ink: #eef2e6;
  --font-display: "Pixelify Sans", system-ui, sans-serif;
  --font-text: "Space Grotesk", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 700;
  --display-tracking: -0.01em;
  --display-tracking-xl: -0.015em;
  --ly-scale: 0.96;
}`;

const STYLES = [
  "/assets/ui/cards.css",
  "/assets/motion/motion.css",
  "/assets/backgrounds/backgrounds.css",
  "/assets/layout/layout.css",
  "/assets/icons/icon.css",
];

const FRAGMENT_STYLES = [
  "/assets/ui/base.css",
  "/assets/ui/terminal-run/fragment.css",
  "/assets/ui/window/fragment.css",
  "/assets/ui/chat/fragment.css",
  "/assets/ui/toggles/fragment.css",
  "/assets/ui/search/fragment.css",
  "/assets/ui/stat/fragment.css",
  "/assets/ui/notify/fragment.css",
  "/assets/diagrams/diagram.css",
];

/** the <html> attributes every page shares (the deal: type, radius, ground, buttons) */
export const KIT_HTML = {
  lang: "en",
  "data-type": "software",
  "data-radius": "soft",
  "data-ground": "sand",
  "data-buttons": "tonal",
  "data-motion": "",
} as const;

export function KitHead({ layered = false, moments = false }: { layered?: boolean; moments?: boolean }) {
  return (
    <>
      <meta name="site-kind" content="software" />
      <meta name="page-type" content="software" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400..700&family=Space+Grotesk:wght@400..700&family=JetBrains+Mono:wght@400..500&display=swap"
      />
      {layered ? (
        <style
          dangerouslySetInnerHTML={{
            __html: '@layer kit, theme, base, components, utilities;\n@import url("/assets/system.css") layer(kit);',
          }}
        />
      ) : (
        <link rel="stylesheet" href="/assets/system.css" />
      )}
      {STYLES.map((href) => (
        <link key={href} rel="stylesheet" href={href} />
      ))}
      <style dangerouslySetInnerHTML={{ __html: PALETTE }} />
      {FRAGMENT_STYLES.map((href) => (
        <link key={href} rel="stylesheet" href={href} />
      ))}
      <link rel="stylesheet" href="/site.css" />
      <script dangerouslySetInnerHTML={{ __html: HEAD_SCRIPT }} />
      {/* the grounds' page tokens before the first paint (plain, not deferred) */}
      <script src="/assets/backgrounds/backgrounds.js" />
      {moments && <link rel="modulepreload" href="/assets/moments/moments.js" />}
      {moments && <link rel="modulepreload" href="/assets/moments/lib.js" />}
    </>
  );
}
