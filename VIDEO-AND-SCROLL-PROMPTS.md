# Invincible Solution — Scroll Website Prompts, Video Prompts & Creative Guide

## 1. Creative & UI/UX Recommendations Applied

1. **Brand Color System Sampled Directly From Your `IS` Logo:**
   - **Canvas Ground:** `#0B0C0E` (Architectural Obsidian) & `#13161B` (Raised Slate) — matches the heavy charcoal geometry of `IS` and prevents sterile flat `#000000`.
   - **Signature Accent:** `#FF6A00` (Invincible Signal Orange) — sampled directly from the `IS` swoosh, top block, `SOLUTION` sub-mark, and the **4 rising orange signal squares**.
   - **Button Contrast Discipline:** Dark charcoal ink `#0B0C0E` on solid `#FF6A00` buttons (`7.1:1` contrast) and deep amber `#C44700` on light paper (`4.7:1` contrast) instead of unreadable white-on-orange.
   - **Official Quotation Sheet Contrast:** Warm Architectural Limestone `#F3EFE7` with `#16181C` charcoal typography so the client quotation reads like an actual signed proposal dossier and prints cleanly to A4 PDF.

2. **High-Level Logo-Only Preloader (`#is-preloader`):**
   - Displays **only** the `IS | INVINCIBLE SOLUTION` SVG emblem on an obsidian stage (`#090A0C`) with zero progress bars or percentage clutter.
   - **4-Stage Motion Choreography:**
     1. The 4 orange signal squares snap in sequentially (`0.08s–0.32s`), echoing the 4 Founders & CEOs.
     2. The sweeping orange Bezier swoosh wipes dynamically across the waist.
     3. The monolithic `i` and split `S` slabs unmask vertically while the center divider draws outward.
     4. `INVINCIBLE SOLUTION` slides out cleanly from the divider mask, kissed by one subtle specular light sweep, then lifts like a vertical architectural shutter.

3. **Zero Emojis — Animated Custom SVGs Only:**
   - Every UI icon across Meta Ads, Google Ads, Creative Generation, Qualification Filters, FAQ `+` markers, and Direct Contact links uses custom hand-authored vector SVG paths with `stroke-dashoffset` traces and pulse rings gated behind `data-motion="on"`.

4. **How `10k-websites.zip` Is Integrated:**
   - Unchanged engine files (`scene.js`, `scene.css`, `fx.js`, `fx.css`, `filmtype.js`, `filmtype.css`) are installed directly inside `site/`.
   - Tooling (`encode.mjs`, `depth.mjs`, `check.mjs`, `preview.mjs`, `track.mjs`, `typesync.mjs`, `brand.mjs`) is prepared inside `.10k/tools/`.

---

## 2. Master Prompt for Scroll-Driven Website (Reusable Master Brief)

Use this master prompt whenever briefing an AI developer or iterating the Invincible Solution scroll landing page:

```text
Build a studio-grade, scroll-driven real estate performance agency landing page for "Invincible Solution" using the 10K Websites scroll engine (scene.js, fx.js) and a high-FPS HTML5 Canvas scroll-scrubbing hero.

Brand & Contacts:
- Brand: Invincible Solution (IS monogram in dark charcoal + electric orange #FF6A00 swoosh + 4 rising orange signal squares)
- Founders & CEOs (4): Jaimin Patel, Nikhil Pawar, Fenil Limbachiya, Nitin Supekar
- Phone / WhatsApp: +91 8200095497
- Email: fdimond423@gmail.com

Core Offering & Pricing Guardrails:
- Service: Qualified Real Estate Lead Generation via Meta Ads and Google Ads
- Fixed Management Retainer: ₹19,999 / month (Ad budget NOT included)
- Strict Deliverables inside ₹19,999: Qualified real estate lead campaigns, custom ad creatives, and campaign post generation only (do not fabricate extra retainers, awards, or fake client testimonials).

Required Architecture & Interactive Features:
1. Logo-Only Loading Curtain: Pure obsidian screen animating ONLY the IS | INVINCIBLE SOLUTION SVG emblem (4 squares -> orange swoosh -> geometric IS unmask -> wordmark reveal -> vertical shutter lift).
2. Scroll-Scrubbed 3-Beat Hero (100vh sticky stage, 500vh scroll span): Descent over twilight urban real estate -> Surge up cantilevered glass tower -> Calm penthouse terrace arrival, with film-coupled Syne display typography.
3. Acquisition System & Expand Showcase: Interactive Meta Ads / Google Ads / Dual-Funnel selector + animated SVG vector icons (strictly ZERO emojis anywhere) + scroll-expanding villa showcase + 4 property vertical index.
4. Signature Interactive Live Quotation Architect: Client enters Project Name, City, Property Type, Platform Mix (Meta + Google / Meta / Google), and custom Monthly Ad Budget (slider + direct ₹ input + quick chips). Live-updates an official Warm Limestone Quotation Dossier showing Item 01 (₹19,999 management fee) + Item 02 (Client Direct Ad Spend) = Total Monthly Investment, plus 1-click Send via WhatsApp (+91 8200095497), Email (fdimond423@gmail.com), Print/Save PDF (@media print A4 layout), and Copy Summary.
5. 4 Founders & CEOs Grid + Developer FAQ + Direct Contact Brief Dispatcher.
6. Color & Typography: Obsidian #0B0C0E, Raised Slate #13161B, Signal Orange #FF6A00 (dark ink #0B0C0E on orange CTAs), Warm Limestone #F3EFE7 paper for the quotation sheet; Outfit (display) + Plus Jakarta Sans (body) + JetBrains Mono (tabular telemetry).
```

---

## 3. Three AI Video Prompts (Ready for Frame-by-Frame Scroll Extraction)

Designed strictly by `10k-websites` motion physics (`shots.md` + `prompt-laws.md`):
- **Every camera movement agrees with downward scrolling** (descending, zooming inward, gliding forward — never flying backward or upward away from the user).
- **Use your generated keyframes in `site/assets/` as Start & End Frames** inside Kling / Seedance 2.0 / OpenArt / Runway / Veo so every clip joins seamlessly!
- **Settings:** `16:9` (Desktop), `24fps` or `30fps`, `5 seconds` per clip, `Audio: OFF`.

### Video Prompt 1 — Beat 1 -> Beat 2: "The Skyline Descent" (5s)
- **Start Frame:** `site/assets/hero-beat-1.jpg`
- **End Frame:** `site/assets/hero-beat-2.jpg`

```text
One continuous smooth aerial camera dive, no cuts, sound off. Starting from high-altitude blue-hour dusk looking steeply down over the illuminated urban skyline, the camera plunges smoothly forward and downward along the glowing warm amber-orange traffic light trails toward the dark charcoal and glass cantilevered skyscraper right-of-center. As the camera descends rapidly past surrounding glass towers, warm amber light trails streak continuously along the avenues below while twilight mist sweeps softly across the lens edge. In the final second, the camera pitches up seamlessly mid-motion along the lower cantilevered dark glass and brushed steel balconies without stopping, ending mid-glide facing the illuminated amber balcony soffits against a clean deep blue-hour sky on the left. Ultra-sharp photorealistic architectural cinematography, natural dusk light, consistent dark charcoal and warm #FF6A00 amber reflections, no text, no watermarks, no slow-down pause.
```

### Video Prompt 2 — Beat 2 -> Beat 3: "The Penthouse Glass Threshold" (5s)
- **Start Frame:** `site/assets/hero-beat-2.jpg`
- **End Frame:** `site/assets/hero-beat-3.jpg`

```text
One continuous seamless architectural camera glide, no cuts, sound off. Continuing the smooth upward-and-forward glide past the cantilevered dark charcoal-steel and warm amber-lit glass balconies at blue hour, the camera sweeps cleanly up to the upper penthouse level and passes straight through the frameless floor-to-ceiling glass threshold with a soft warm amber optical lens flare across the glass edge. Once inside, the camera decelerates gracefully onto the quiet dark basalt stone gallery terrace, coming to a rock-steady architectural rest facing down the warm recessed amber cove-lit dark slate wall on the left and panoramic city avenue light trails glowing far below on the right. Crisp depth front to back, serene luxury atmosphere, zero people, zero text, zero logos, no watermarks.
```

### Video Prompt 3 — Optional Bonus Clip: "Real Estate Signal Pulse & Villa Reveal" (5s — For Section 3 or Mobile Hero)
- **Start Frame:** `site/assets/villa-twilight.jpg` *(or generate standalone for a 9:16 mobile reel)*

```text
One continuous smooth architectural dolly-in glide, no cuts, sound off. Starting wide over the still dark infinity reflecting pool at twilight blue hour, the camera glides low and forward across the water surface toward the cantilevered concrete, dark charcoal steel, and warm amber-glowing glass luxury villa. Gentle twilight ripples shimmer across the warm orange reflections in the pool while interior pendant lights cast a crisp amber glow across the stone terrace. The camera eases smoothly into a poised, balanced composition framing the illuminated living pavilion on the right with calm twilight sky and dark slate water on the left for clear foreground typography. Photorealistic architectural film, 24fps, consistent charcoal and amber palette, zero people, zero text, no watermarks.
```

---

## 4. How to Convert Your Generated Videos Into Frame-by-Frame WebP Scrubbing (or Scrub MP4)

Once you download `clip1.mp4` and `clip2.mp4` from your AI video generator into `review/`:

### Option A: True Frame-by-Frame WebP Sequence (Zero Seek Lag)
1. Join your 2 clips cleanly and export **144–240 crisp WebP frames** directly into `site/assets/frames/`:
   ```bash
   ffmpeg -i review/clip1.mp4 -i review/clip2.mp4 -filter_complex "[0:v]fps=24,scale=1440:810:force_original_aspect_ratio=increase,crop=1440:810,setsar=1[a];[1:v]fps=24,scale=1440:810:force_original_aspect_ratio=increase,crop=1440:810,setsar=1,trim=start_frame=1,setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1:a=0[v]" -map "[v]" -an review/hero-joined.mp4
   ffmpeg -i review/hero-joined.mp4 -vf "fps=24,scale=1440:-2" -c:v libwebp -q:v 80 site/assets/frames/frame_%04d.webp
   ```
2. Open `site/app.js` and update `IS_FRAME_SEQUENCE`:
   ```js
   const IS_FRAME_SEQUENCE = {
     enabled: true,
     count: 239, // exact total number of frame_*.webp files created
     path: (idx) => `assets/frames/frame_${String(idx).padStart(4, '0')}.webp`,
   };
   ```

### Option B: `10k-websites.zip` Native Scrub-Ready MP4 (`encode.mjs`)
1. Join your clips into `review/hero-joined.mp4` as above, then run:
   ```bash
   node .10k/tools/encode.mjs review/hero-joined.mp4 site/assets --mobile --focus 0.62
   ```
2. Replace `<canvas id="is-hero-canvas" ...>` in `site/index.html` with the `<video data-k-scrub ...>` tag printed by `encode.mjs` — `scene.js` will stream it as a Blob and scrub it automatically.

---

## 5. Direct Veo 3 / Veo 3.1 Workflow (Google AI Pro / Ultra & Google Flow)

Because you have **Veo 3 Premium**, use one of these two direct workflows to generate the exact matching footage without visual drift:

### Workflow A — Best Control: Google Flow (`Veo 3` / `Veo 3.1` -> Frames to Video)
1. Open **Google Flow** and switch to **Frames to Video** (`Veo 3` / `Veo 3.1`, `16:9`, `8s` or `5s`).
2. **Clip 1:** Upload `site/assets/hero-beat-1.jpg` as **Start Frame** and `site/assets/hero-beat-2.jpg` as **End Frame**, then paste **Video Prompt 1** plus:
   `Silent video only, no dialogue, no speech, no background music.`
3. **Clip 2:** Upload `site/assets/hero-beat-2.jpg` as **Start Frame** and `site/assets/hero-beat-3.jpg` as **End Frame**, then paste **Video Prompt 2** plus:
   `Silent video only, no dialogue, no speech, no background music.`

### Workflow B — Direct in Gemini (`gemini.google.com` -> Veo 3 Video)
If generating a single 8-second hero video directly inside Gemini with `hero-beat-1.jpg` uploaded (or text-only):

```text
One continuous unbroken 8-second architectural camera journey in twilight blue hour, 16:9, photorealistic cinematography, silent video only with no dialogue, no speech, and no music. Starting high above a dark modern metropolitan glass skyline looking steeply down at glowing warm amber-orange traffic light trails converging on a sleek dark charcoal-and-glass cantilevered skyscraper right-of-center, the camera plunges smoothly downward along the glowing orange avenues, sweeps upward past illuminated amber cantilevered glass balconies, glides cleanly through a frameless floor-to-ceiling penthouse glass wall with a subtle warm amber flare, and settles calmly onto a minimalist dark basalt penthouse gallery terrace overlooking the city below on the right with a clean dark shadow wall on the left. Consistent obsidian charcoal and warm #FF6A00 amber architectural lighting, zero text, zero logos, zero watermarks.
```

### Zero-Install Frame Extraction (No FFmpeg Needed)
Open `review/video-to-frames.html` in Chrome or Edge, select your downloaded Veo 3 `.mp4` clip(s), pick `site/assets/frames/` when prompted, and it automatically exports numbered `frame_0001.webp` frames at `24fps` and gives you the exact `count` to paste into `site/app.js`.

