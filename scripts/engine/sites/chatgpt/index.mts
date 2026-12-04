import type { SiteRules } from "../types.mts";

// ChatGPT paints the scroll fade at the top of the thread with
// `linear-gradient(to bottom, currentColor, transparent)`, and sets
// `text-surface` so currentColor resolves to the surface tone. That element
// carries no text: the colour exists only as the gradient's start stop.
//
// The engine maps `color` to the foreground role, which is a light tone in a
// dark palette. The fade then paints a light band over the dark page instead of
// dissolving into it. Mapping that colour back to the background role restores
// the intended fade while keeping the rest of the shell untouched.
export default {
  hostnames: ["chatgpt.com", "www.chatgpt.com", "chat.openai.com"],
  colorMap: [
    {
      selector: '[class*="app-shell-content-fade"]',
      property: "color",
      target: "background",
    },
  ],
} satisfies SiteRules;
