#!/usr/bin/env node
// Mix narration and bed with the channel's sound identity: the music drop before the punchline and the film sounds.
//   node film_mix.mjs --vo public/vo.wav --music public/music.wav --out public/mix.wav \
//     --drop 71.0,73.25 --hit 73.25 --tick 62.6,64.9 --whoosh 12.4 --sting 58.2 [--music-gain 1] [--start 0 --dur 0]
// --drop a,b   bed fades out over 0.17s ending at a, stays silent, returns over 0.5s from b (b = the punchline word).
// --tick       light click: a label, a count landing, an icon lighting.     --hit     low thump: the punchline snap.
// --whoosh     air swell peaking at the given time: a push-through.          --sting   the channel sting (a low drop, no pitch): the lockup.
// --vo none    for a section with no narration. Times are in the source timeline; --start/--dur cut a section.
// A file at <project>/public/sfx/<name>.wav (tick, hit, whoosh, sting) replaces the built-in synth, so licensed
// recordings drop in without code changes. Every built-in sound is synthesized here, so nothing needs a license.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => (a.startsWith("--") ? [...acc, [a.slice(2), all[i + 1]]] : acc), []),
);
for (const k of ["vo", "music", "out"]) if (!args[k]) throw new Error(`--${k} is required`);
const list = (s) => (s ? s.split(",").map(Number) : []);
const start = Number(args.start ?? 0);
const dur = Number(args.dur ?? 0);
const gain = Number(args["music-gain"] ?? 1);
const at = (t) => Math.max(0, Math.round((t - start) * 1000));
const cut = (file) => [...(start ? ["-ss", String(start)] : []), ...(dur ? ["-t", String(dur)] : []), "-i", file];
const ff = (a) => {
  const r = spawnSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...a], { stdio: "inherit" });
  if (r.status) process.exit(r.status);
};

// Built-in sounds. No chimes, bells, dings or melodic notes (Nam's rule): every sound is a click, a thump, air or a sub drop.
const synth = {
  tick: ["-f", "lavfi", "-t", "0.04", "-i", "anoisesrc=d=0.04:c=white:r=48000:a=0.6:s=3", "-af", "highpass=f=1800,lowpass=f=7000,afade=t=out:st=0.004:d=0.03"],
  hit: ["-f", "lavfi", "-t", "0.3", "-i", "aevalsrc=0.7*sin(2*PI*(110*t-60*t*t))*exp(-t*16):s=48000"],
  whoosh: ["-f", "lavfi", "-t", "0.7", "-i", "anoisesrc=d=0.7:c=pink:r=48000:a=0.5:s=7", "-af", "bandpass=f=900:width_type=h:w=1400,afade=t=in:d=0.5:curve=exp,afade=t=out:st=0.5:d=0.2"],
  sting: ["-f", "lavfi", "-t", "1.4", "-i", "aevalsrc='0.75*sin(2*PI*(80*t-20*t*t))*exp(-t*3.5)+0.15*(random(0)*2-1)*exp(-t*9)':s=48000", "-af", "lowpass=f=2400"],
};
// Where each sound's peak sits after its start, so `--whoosh t` peaks on t.
const lead = { tick: 0, hit: 0, whoosh: 0.5, sting: 0 };
const level = { tick: 0.6, hit: 1, whoosh: 1.6, sting: 0.8 };

const cache = path.join(tmpdir(), "film_mix");
mkdirSync(cache, { recursive: true });
const sfxDir = path.join(path.dirname(path.resolve(args.out)), "sfx");
const source = (name) => {
  const own = path.join(sfxDir, `${name}.wav`);
  if (existsSync(own)) return own;
  const file = path.join(cache, `${name}.wav`);
  ff([...synth[name], "-ar", "48000", "-ac", "1", file]);
  return file;
};

let bed = String(gain);
if (args.drop) {
  const [a, b] = list(args.drop).map((t) => t - start);
  const o = a - 0.17;
  bed = `${gain}*if(lt(t,${o}),1,if(lt(t,${a}),1-(t-${o})/0.17,if(lt(t,${b}),0,min(1,(t-${b})/0.5))))`;
}

const noVo = args.vo === "none";
const inputs = [...cut(args.music), ...(noVo ? [] : cut(args.vo))];
const filters = [`[0]volume='${bed}':eval=frame[bed]`];
const mixIn = noVo ? ["[bed]"] : ["[bed]", "[1]"];
let idx = noVo ? 1 : 2;
for (const name of ["tick", "hit", "whoosh", "sting"]) {
  const times = list(args[name]);
  if (!times.length) continue;
  inputs.push("-i", source(name));
  filters.push(`[${idx}]asplit=${times.length}${times.map((_, i) => `[${name}${i}]`).join("")}`);
  times.forEach((t, i) => {
    filters.push(`[${name}${i}]adelay=${at(t - lead[name])}:all=1,volume=${level[name]}[${name}o${i}]`);
    mixIn.push(`[${name}o${i}]`);
  });
  idx++;
}
filters.push(`${mixIn.join("")}amix=inputs=${mixIn.length}:normalize=0:duration=first,alimiter=limit=0.95[out]`);
ff([...inputs, "-filter_complex", filters.join(";"), "-map", "[out]", "-ar", "48000", args.out]);
