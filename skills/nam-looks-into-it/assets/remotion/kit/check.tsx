// Layout probe for scripts/framecheck.mjs. Render <CheckProbe /> once inside Main; it does nothing unless the render
// gets inputProps { framecheck: true }. Then, on every frame, it measures what the browser actually laid out (all text,
// crops, images, shapes) and logs it as one FRAMECHECK line, which framecheck.mjs scores.
import { useLayoutEffect } from "react";
import { continueRender, delayRender, getInputProps, useCurrentFrame, useVideoConfig } from "remotion";

type Item = { kind: string; r: [number, number, number, number]; text?: string; words?: number; fs?: number; overflow?: boolean; clip?: string[]; line?: number };

const box = (r: DOMRect): Item["r"] => [Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)];

const visible = (el: Element) => {
  let o = 1;
  for (let e: Element | null = el; e; e = e.parentElement) {
    const s = getComputedStyle(e);
    if (s.display === "none" || s.visibility === "hidden") return 0;
    o *= +s.opacity;
  }
  return o;
};

const images = new Map<string, Promise<ImageData | null>>();
const pixels = (url: string) => {
  if (!images.has(url))
    images.set(
      url,
      new Promise((res) => {
        const im = new Image();
        im.onload = () => {
          const c = document.createElement("canvas");
          c.width = im.naturalWidth;
          c.height = im.naturalHeight;
          const g = c.getContext("2d")!;
          g.drawImage(im, 0, 0);
          res(g.getImageData(0, 0, c.width, c.height));
        };
        im.onerror = () => res(null);
        im.src = url;
      }),
    );
  return images.get(url)!;
};

// Edges of a source-pixel crop rect that cut through ink: a glyph, rule or table line touching the crop boundary.
const clipped = (d: ImageData, [x, y, w, h]: number[]) => {
  const lum = (px: number, py: number) => {
    const i = (Math.min(d.height - 1, Math.max(0, py)) * d.width + Math.min(d.width - 1, Math.max(0, px))) * 4;
    return 0.2126 * d.data[i] + 0.7152 * d.data[i + 1] + 0.0722 * d.data[i + 2];
  };
  const hist = new Array(26).fill(0);
  for (let py = y; py < y + h; py += 3) for (let px = x; px < x + w; px += 3) hist[Math.floor(lum(px, py) / 10)]++;
  const bg = hist.indexOf(Math.max(...hist)) * 10 + 5;
  const ink = (px: number, py: number) => Math.abs(lum(px, py) - bg) > 80;
  const count = (pts: [number, number][]) => pts.filter(([a, b]) => ink(a, b)).length;
  const span = (n: number) => Array.from({ length: n }, (_, i) => i);
  const edges: [string, [number, number][]][] = [
    ["top", span(w).map((i) => [x + i, y])],
    ["bottom", span(w).map((i) => [x + i, y + h - 1])],
    ["left", span(h).map((i) => [x, y + i])],
    ["right", span(h).map((i) => [x + w - 1, y + i])],
  ];
  return edges.filter(([, pts]) => count(pts) > 2).map(([name]) => name);
};

const measure = async (frameH: number): Promise<Item[]> => {
  const items: Item[] = [];
  for (const el of document.querySelectorAll<HTMLElement>("body *")) {
    if (el.closest("defs, filter")) continue;
    const o = visible(el);
    if (o < 0.05) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const textNodes = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent!.trim());
    if (textNodes.length && !(el instanceof SVGElement)) {
      const range = document.createRange();
      range.setStartBefore(textNodes[0]);
      range.setEndAfter(textNodes[textNodes.length - 1]);
      const tr = range.getBoundingClientRect();
      const scale = el.offsetWidth ? r.width / el.offsetWidth : 1;
      const fs = parseFloat(getComputedStyle(el).fontSize) * scale;
      const kind = el.closest("[data-check=caption]") ? "caption" : el.closest("[data-check=hook]") ? "hook" : fs < frameH * 0.015 && o < 0.75 ? "tag" : "text";
      items.push({ kind, r: box(tr), text: el.textContent!.trim().slice(0, 60), words: textNodes.map((n) => n.textContent).join(" ").split(/\s+/).filter((w) => /[a-z]/i.test(w)).length, fs: Math.round(fs), overflow: el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow === "visible" && el.clientWidth > 0 });
    }
    if (o < 0.3) continue;
    const full = r.width * r.height > window.innerWidth * window.innerHeight * 0.95;
    if (el.dataset.check === "fill") items.push({ kind: "fill", r: box(r) });
    else if (el.dataset.check === "crop") {
      const src = el.querySelector("img")?.src;
      const rect = el.dataset.rect!.split(",").map(Number);
      const k = +el.dataset.k!;
      const d = src ? await pixels(src) : null;
      items.push({ kind: "crop", r: box(r), text: `${el.dataset.src} [${el.dataset.rect}]`, clip: d ? clipped(d, rect) : ["unreadable"], line: Math.round(((rect[3] - 12) / +el.dataset.lines!) * k) });
    } else if (el.tagName === "IMG" || el.tagName === "CANVAS" || el.tagName === "VIDEO") items.push({ kind: full ? "fill" : "content", r: box(r) }); // a full-frame photo or aerial fills the frame
    else if (!full && el instanceof SVGGeometryElement) items.push({ kind: "content", r: box(r) });
    else if (!full && !(el instanceof SVGElement)) {
      const bg = getComputedStyle(el).backgroundColor;
      if (bg && bg !== "transparent" && !/rgba\(.*,\s*0\)$/.test(bg)) items.push({ kind: "content", r: box(r) });
    }
  }
  return items;
};

export const CheckProbe = () => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  const on = (getInputProps() as { framecheck?: boolean }).framecheck === true;
  useLayoutEffect(() => {
    if (!on) return;
    const h = delayRender(`framecheck ${frame}`);
    requestAnimationFrame(() =>
      requestAnimationFrame(async () => {
        const items = await measure(height);
        console.log("FRAMECHECK" + JSON.stringify({ frame, items }));
        continueRender(h);
      }),
    );
  }, [frame, on, height]);
  return null;
};
