<div align="center">

# Happy New Year Wonderland

**An interactive, multi-stage New Year celebration theater built with React 19, TypeScript, Tailwind CSS v4, GSAP, dual-layer HTML5 Canvas fireworks, real worldwide fireworks cinema reels, floating sky lanterns, rooftop companion mascots, Web Audio synthesis, and shareable WhatsApp keepsake greeting cards.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-happy--new--year--wonderland--xmar.vercel.app-C49A3A?style=for-the-badge&logo=vercel&logoColor=white)](https://happy-new-year-wonderland-xmar.vercel.app/)
[![GitHub Repo](https://img.shields.io/badge/GitHub-viochris%2Fhappy--new--year--wonderland-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/viochris/happy-new-year-wonderland)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript_5.7-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-0F172A?style=for-the-badge&logo=tailwind-css&logoColor=38BDF8)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP_3.12-1B262C?style=for-the-badge&logo=greensock&logoColor=88CE02)](https://gsap.com/)
[![Vite](https://img.shields.io/badge/Vite_6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Vitest](https://img.shields.io/badge/Vitest_3.0-4_Passed-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)

<br />

<img src="img/02-observatory-hero.png" alt="Happy New Year Wonderland Observatory stage showing the live midnight countdown, real fireworks video player, city skyline silhouette, and decorative gala frame" width="860" />

<sub>Full-HD Observatory stage (`1920x1080`) featuring the live January 1 countdown directly beneath the headline, click-to-toggle fireworks cinema, three worldwide scene tabs, outer gutter ornaments, twinkling stars, rising sky lanterns, and an illuminated harbor skyline.</sub>

<br />

**[Live Demo](https://happy-new-year-wonderland-xmar.vercel.app/)** · **[Overview](#overview)** · **[Visual Direction](#visual-direction-and-design-system)** · **[Features](#features-and-interactive-stages)** · **[Screenshots](#screenshots)** · **[Audio System](#audio-system-and-browser-autoplay)** · **[Architecture](#architecture-and-rendering-pipeline)** · **[Getting Started](#getting-started)** · **[Deployment](#production-build-and-deployment)** · **[Troubleshooting](#troubleshooting)**

</div>

---

## Important Notes

* **Best Experienced on Laptop or Desktop (`1360px+` Widescreen).** This experience is crafted and tuned primarily for laptop and desktop computers rather than smartphones or small tablets. Because the theater runs a continuous dual-layer HTML5 `<canvas>` fireworks engine (stars, shooting stars, ambient bursts, interactive salvos, confetti, and cursor sparkler trails), looping H.264 MP4 `<video>` celebration reels, GSAP spring animations, backdrop frost blur effects, SVG skyline animations, drifting sky lanterns, and live Web Audio API synthesis simultaneously, mobile browsers and lower-powered phones may experience heavier battery or GPU load, occasional frame drops, vertical column stacking, and hidden outer gutter ornaments. Open it on a `1360px+` laptop or desktop screen for the smoothest performance, full hanging perimeter decorations, and complete side-by-side stage framing.
* **Pure greeting experience without games.** Happy New Year Wonderland is intentionally designed as a warm, heartfelt, animated New Year celebration theater and interactive eCard rather than an arcade game, quiz, or corporate SaaS template. Every screen invites visitors to anticipate midnight, watch real fireworks from around the world, unseal encouraging wishes, listen to festive music, interact with cozy companions, and send personalized cards to friends and family with zero scores, timers, or competitive mechanics getting in the way of the mood.
* **Browser sound autoplay behavior.** Modern desktop and mobile browsers block unmuted audio playback until the visitor performs an explicit user gesture on the page. Because of that rule, the application greets visitors with an illustrated entrance curtain featuring two clear choices (`Light Up the New Year & Start Music` and `Enter Quietly`) so clicking to enter unlocks the Web Audio API synthesizer and bundled OGG track reliably across Chrome, Edge, Safari, Android, and iOS without silent failures or confusing browser popups.
* **Client-side storage and privacy.** All personal data created inside the application stays strictly inside the visitor's own browser with no backend server, no database, no user accounts, and no analytics telemetry. Sky lantern wishes released on Stage 2 persist locally via `localStorage`, while personalized greeting cards created on Stage 4 encode their recipient, sender, message, visual mood, typography, and wax seal directly inside shareable URL query parameters so anyone opening the link immediately sees a customized card crafted just for them.
* **Self-contained media bundle.** Every photograph, MP4 fireworks reel, looping GIF, custom mascot SVG, and OGG audio track is saved directly under `public/media/` or `public/audio/` and kept under `5 MB` per file so the site loads quickly and deploys cleanly to static hosts such as Vercel, Netlify, Cloudflare Pages, and GitHub Pages without relying on fragile third-party hotlinks that might expire or trigger CORS errors in production.

---

## Table of Contents

1. [Overview](#overview)
2. [Visual Direction and Design System](#visual-direction-and-design-system)
3. [Features and Interactive Stages](#features-and-interactive-stages)
4. [Screenshots](#screenshots)
5. [Audio System and Browser Autoplay](#audio-system-and-browser-autoplay)
6. [Architecture and Rendering Pipeline](#architecture-and-rendering-pipeline)
7. [Tech Stack](#tech-stack)
8. [Project Structure](#project-structure)
9. [Bundled Media and Audio Inventory](#bundled-media-and-audio-inventory)
10. [Getting Started](#getting-started)
11. [Available Scripts and Testing](#available-scripts-and-testing)
12. [Production Build and Deployment](#production-build-and-deployment)
13. [Design Challenges and Solutions](#design-challenges-and-solutions)
14. [Accessibility and Quality Verification](#accessibility-and-quality-verification)
15. [Known Limitations](#known-limitations)
16. [Roadmap](#roadmap)
17. [Troubleshooting](#troubleshooting)
18. [Contributing](#contributing)
19. [License](#license)

---

## Overview

Happy New Year Wonderland is a multi-stage, client-side interactive greeting website created with React 19, TypeScript, Tailwind CSS v4, GSAP, and custom HTML5 Canvas rendering. Rather than cramming every element onto a single endless scrolling landing page or borrowing sterile portfolio layouts, the experience is structured as a four-stop midnight gala theater set above an illuminated waterfront skyline. Visitors begin at an illustrated invitation curtain and move gracefully between four focused rooms through a persistent top navigation bar featuring smooth scroll-to-top transitions, live music controls, a motion pause toggle, and quick access to the card editor.

Every visual and technical detail is tailored to feel like an authentic, lantern-lit New Year rooftop celebration from the first click through the final shared greeting. Behind and in front of the stage cards, a dual-layer fireworks canvas renders twinkling starfields, shooting stars, distant ambient blooms, interactive click-anywhere salvo explosions, golden confetti showers, and trailing cursor sparkler embers. Framing the entire theater are Art-Deco corner sunbursts, interactive musical bistro string lights along the top edge, drifting mini paper sky lanterns, hanging outer-gutter ornaments on widescreen displays, a rotating harbor Ferris wheel, and an illuminated party boat gliding gently along the water reflection line.

### Project Summary

| Aspect | Specification |
|---|---|
| **Application Type** | Multi-stage interactive New Year greeting web application (React 19 + TypeScript + Vite 6) |
| **Core Stages** | Entrance Curtain, Stage 1 Observatory, Stage 2 Lanterns, Stage 3 Lounge, Stage 4 Keepsake Card |
| **Live Countdown** | Automatic targeting of upcoming January 1 midnight in `tabular-nums` monospace (`Days`, `Hours`, `Minutes`, `Seconds`) |
| **Fireworks & Visuals** | Dual-layer HTML5 Canvas (`z-0` ambient + `z-30` interactive) plus 6 distinct H.264 MP4 celebration reels |
| **Audio Engine** | Hybrid Web Audio API synthesizer (`Music Box` + `Midnight Waltz` + SFX + `DynamicsCompressorNode`) and bundled `auld-lang-syne.ogg` |
| **Card Personalization** | 4 stationery moods, 5 Google Font handwriting/editorial styles, 4 SVG wax seals, sealed-by-default envelope, PNG export, WhatsApp share |
| **Persistence** | `localStorage` for user-released sky lanterns, in-memory React state for unsealed terrace lanterns, URL query parameters for shareable cards |
| **Automated Tests** | `4/4` unit tests passing via Vitest (`src/utils/__tests__/core.test.ts`) plus strict `tsc --noEmit` and `tsc -b` checks |
| **Author Credit** | `Built by Silvio Christian, Joe with vibe coding` |

---

## Visual Direction and Design System

The creative direction draws inspiration from an upscale midnight rooftop gala overlooking a glowing harbor city, pairing deep atmospheric indigo skies with champagne gold foil, warm paper-lantern amber, delicate rose gold highlights, and readable moonlight ivory stationery. Instead of relying on harsh monochrome minimalism or noisy neon gradients, every accent hue carries a clear emotional role across the four stages. High-contrast pairing ensures that headlines, countdown numerals, form labels, and footer text stay crisp over translucent dark glass panels while background fireworks, spotlights, and city windows softly breathe behind the framing layer.

Typography plays an equally expressive role in giving the greeting card experience genuine personality instead of looking like a generic dashboard template. Six curated Google Fonts work together inside a deliberate visual hierarchy spanning grand engraved serif titles, flowing celebratory calligraphy, cozy handwritten stage eyebrows, crisp modern sans-serif UI controls, and tabular monospace digits for the live ticking countdown clock. On the Keepsake Card stage, visitors can even swap between five distinct card lettering styles inside a balanced two-row selector grid while watching the live preview and exported PNG canvas update with matching typography.

### Color Palette

| Token | Hex | Role Across the Theater |
|---|---|---|
| **Midnight Eve Indigo** | `#070B19` | Primary night-sky canvas, deep button ink on gold surfaces, and solid media framing |
| **Deep Gala Navy** | `#0B1024` | Translucent frosted stage cards (`bg-[#0B1024]/82`) layered cleanly above the ambient sky |
| **Champagne Starlight Gold** | `#F7D060` | Primary celebration accent, active stage tabs, calligraphic highlights, and corner filigree |
| **Warm Sparkler Amber** | `#FF9F45` | Lantern glow, handwritten eyebrows, secondary sparks, and release lantern actions |
| **Celebratory Rose Gold** | `#F472B6` | Festive confetti accents, Lounge eyebrow label, validation feedback, and bow details |
| **Moonlight Ivory** | `#FAF6EE` | Primary display copy, card stationery option, and high-contrast readable body prose |
| **Soft Starlight Slate** | `#CBD5E8` | Calm secondary descriptions, captions, inactive navigation items, and metadata |

### Typography Hierarchy

| Role | Font Family | Usage |
|---|---|---|
| **Editorial Headlines** | `Playfair Display` | Main stage headlines (`Waiting for the Golden Midnight`, `Midnight Cinema & Festive Toasts`) |
| **Celebration Calligraphy** | `Great Vibes` | Flowing gold script accents, card greeting signature, and featured keepsake lettering |
| **Secondary Card Scripts** | `Dancing Script`, `Caveat`, `Cormorant Garamond` | Selectable card typography styles inside the Keepsake Card studio |
| **Engraved Display** | `Cinzel Decorative` / `Cormorant Garamond` | Lantern card titles, mascot names, and italic wish quotes |
| **Handwritten Eyebrows** | `Caveat` | Warm stage subtitles, speech bubble headers, and lantern unsealed counters |
| **UI Body & Controls** | `Plus Jakarta Sans` | Navigation tabs, buttons, form controls, card descriptions, and footer text |
| **Live Countdown Clock** | `JetBrains Mono` | `tabular-nums` Days, Hours, Minutes, and Seconds preventing horizontal digit jitter |

---

## Features and Interactive Stages

### Entrance Curtain (`EntranceCurtain.tsx`)

The experience opens with a centered midnight invitation modal adorned with Art-Deco corner filigree and the custom circular pocket-watch mascot (`mascot-clock.svg`). When someone opens a default URL, the dialog introduces the four enchanted stops in a balanced three-line paragraph without inline colons, keeping the phrase `New Year card.` cleanly together on the final line. When someone opens a personalized share link carrying `?to=&from=&msg=&mood=`, the curtain automatically transforms into a private invitation displaying the sender and recipient names right at the doorway. Two generous action buttons allow visitors to either unlock music with an immediate fireworks salvo (`Light Up the New Year & Start Music`) or enter silently (`Enter Quietly`) with zero surprise audio.

### Persistent Gala Top Bar (`GalaTopBar.tsx`)

Once inside the theater, visitors navigate effortlessly across all four stages (`1 Observatory`, `2 Lanterns`, `3 Lounge`, `4 Keepsake Card`) via a responsive frosted-glass navigation bar anchored at the top of the viewport. On the utility side, visitors have direct access to `Edit Card`, `Play Music` / `Pause Music`, `Next Song`, and `Pause Motion` / `Resume Motion` alongside a clean trigger for launching sky fireworks. Both toggle buttons lock their desktop widths (`sm:w-[116px]` for music and `sm:w-[118px]` for motion) so switching labels never causes neighboring buttons to jump sideways. On narrow mobile viewports, the utility actions neatly reorganize into a balanced two-by-two grid with zero horizontal scrolling or cramped wrapping.

### Stage 1 Observatory (`StageObservatory.tsx`)

The Observatory serves as the emotional centerpiece of the website, presenting the live countdown directly beneath the centered `Waiting for the Golden Midnight` headline so visitors immediately see the exact time remaining until January 1. Below the countdown sits a real widescreen fireworks cinema player backed by three distinct H.264 MP4 clips (`Grand Finale`, `Harbor Festival` in St. Pauls Bay Malta, and `City Skyline` in Buenos Aires) with crisp JPEG posters. Clicking anywhere directly on the video frame or tapping the compact icon-only play/pause button toggles playback smoothly without cluttering the frame with verbose text labels. Beneath the player, all three scene selector tabs remain side by side in a symmetrical three-column grid across both desktop and narrow mobile screens with centered two-line titles.

### Stage 2 Lanterns (`StageLanterns.tsx`)

Lantern Terrace pairs a framed real Yi Peng sky lantern banner with six interactive hanging paper lanterns that visitors can tap to unseal thoughtful New Year wishes, classic inspirational quotes, and looping celebratory GIF artwork. Each opened lantern displays inside an accessible modal with keyboard `Escape` dismissal, focus return to the original trigger button, and a clean close button without redundant extra action buttons. Opened lantern IDs are lifted into application state inside `App.tsx`, meaning any lantern you unseal remains marked `Unsealed` when switching to other stages and returning, yet naturally resets to sealed when refreshing the browser page. On the right half of the terrace, visitors can write a personal hope (up to `160` characters) and release it as a glowing sky lantern persisted in `localStorage`, complete with a clear-all button when ready to tidy up.

### Stage 3 Lounge (`StageLounge.tsx`)

Champagne Lounge blends a cozy midnight cinema with three playful illustrated rooftop companions designed to deliver warm rotating blessings instead of competitive mini-games. On the left column, visitors switch between three completely original celebration videos (`Nagaoka Starmine`, `Tokyo Sparklers`, and `Rome Horizon`) that never duplicate the clips shown in Stage 1. The cinema title rests cleanly on its own top row above a fixed three-column tab bar so changing videos never shifts the buttons onto a second line or jumps the card height. On the right column, clicking Barnaby Bear (`mascot-bear.svg`), Tickton Watch (`mascot-clock.svg`), or The Midnight Toast (`mascot-toast.svg`) triggers a buoyant GSAP spring bounce, a soft harmonic chime, a localized fireworks burst, and a rotating toast inside the gilded speech bubble below.

### Stage 4 Keepsake Card (`StageKeepsake.tsx` & `EditCardModal.tsx`)

The Keepsake Card studio allows visitors to craft, preview, seal, export, and share a deeply personal New Year greeting card without leaving the browser. To preserve the delight of receiving a real letter, the keepsake envelope defaults to a sealed cover decorated with a wax crest so recipients must click `Unseal Envelope` first to reveal the greeting inside. The card opens with `Dear My Friend,` followed by a heartfelt two-paragraph default message (supporting up to `1200` characters) and a two-line closing signature (`Warmly,` above `Silvio Christian, Joe`). Visitors can customize four visual stationery moods (`Midnight Gold`, `Lantern Amber`, `Rose Champagne`, `Moonlight Ivory`), five expressive font styles arranged in a balanced `3 + 2` grid (`sm:grid-cols-6`), and four custom SVG wax seal crests (`Starburst Crest`, `Champagne Flutes`, `Sky Lantern`, `Midnight Chime`).

When ready to send, visitors can copy a personalized share URL (`?to=...&from=...&msg=...&mood=...&font=...&seal=...`), listen to the message read aloud via browser speech synthesis, download a high-resolution PNG card, or tap `Share on WhatsApp`. The PNG exporter (`src/utils/cardExport.ts`) waits for `document.fonts.ready` and draws a faithful rounded gradient card complete with postmark stamp, perforated fireworks illustration, exact two-line signature, and matching SVG wax seal crest rendered via `data:image/svg+xml`. On supported mobile devices, `Share on WhatsApp` leverages the Web Share API Level 2 to attach the generated PNG card alongside the pre-filled message containing the personal link, while desktop browsers gracefully fall back to `wa.me/?text=` with the exact personalized greeting text.

### Background Atmosphere and Gala Decorations (`FireworksCanvas.tsx` & `GalaDecorations.tsx`)

Purely decorative, non-blocking layers (`pointer-events-none`) wrap the entire theater in celebration magic without obstructing clicks or text legibility. A dual-layer HTML5 Canvas splits ambient sky elements (twinkling stars, shooting stars, and subtle distant bursts on `z-0`) from interactive bursts (click-anywhere rockets, golden confetti, and mouse sparkler trails on `z-30`). Along the viewport perimeter, SVG Art-Deco corner sunbursts, double confetti swag arcs, twelve clickable musical bistro bulbs, ten twinkling four-point sparkle stars, six gently rising mini paper sky lanterns, and widescreen-only hanging ornaments (`min-[1360px]:flex` crescent, midnight bell, medallion, faceted star, and lantern) frame the cards comfortably at `1440px` and `1920px`. Below the footer, a multi-depth illuminated waterfront skyline features a rotating Ferris wheel, glowing suspension bridge cables, sweeping celebration spotlights, and an illuminated party boat gliding across the harbor waterline. All animations pause immediately when the user toggles `Pause Motion` or enables OS `prefers-reduced-motion`.

---

## Screenshots

> All desktop screenshots below were captured in **Full-HD (`1920x1080`)** directly from the live production preview server, paired with a responsive mobile portrait capture (`390x844`). Every file is stored locally inside [`img/`](./img).

### Entrance Curtain and Observatory (`1920x1080`)

| Entrance Curtain | Stage 1 Observatory Hero |
|:---:|:---:|
| ![Entrance curtain dialog with pocket watch mascot and 3-line balanced description](img/01-entrance-curtain.png) | ![Stage 1 Observatory with live countdown, fireworks video player, skyline, and outer ornaments](img/02-observatory-hero.png) |
| Balanced three-line invitation curtain featuring the pocket-watch mascot, zero inline colons, and explicit audio unlock buttons. | Live January 1 countdown centered under the display headline, click-to-toggle fireworks video, three scene tabs, and outer gutter ornaments. |

### Lantern Terrace and Wish Keepsake Modal (`1920x1080`)

| Stage 2 Lantern Terrace | Opened Lantern Wish Modal |
|:---:|:---:|
| ![Stage 2 Lantern Terrace showing Yi Peng banner, 6 hanging lanterns, and personal sky wish form](img/03-lanterns-terrace.png) | ![Accessible lantern modal displaying looping fireworks GIF, heartfelt wish, and quote](img/04-lantern-modal.png) |
| Six glowing hanging lanterns paired with a localStorage-backed sky wish composer and persistent unsealed counter across tab switches. | Clean wish keepsake modal showing celebratory GIF artwork, quote styling, and single top-right dismiss button without redundant clutter. |

### Champagne Lounge and Keepsake Card (`1920x1080`)

| Stage 3 Lounge Cinema and Companions | Stage 4 Sealed Envelope Default |
|:---:|:---:|
| ![Stage 3 Lounge featuring Nagaoka Starmine fireworks video, fixed 3-column tabs, and 3 mascots](img/05-lounge-cinema.png) | ![Stage 4 Keepsake Card displaying the sealed envelope cover with wax seal crest](img/06-keepsake-sealed.png) |
| Three completely distinct celebration videos (`Nagaoka Starmine`, `Tokyo Sparklers`, `Rome Horizon`) alongside three clickable mascot companions. | Default sealed envelope cover encouraging visitors to click `Unseal Envelope` to reveal the personal letter beneath the wax crest. |

### Opened Keepsake Card and Mobile Responsive Framing

<div align="center">

<img src="img/07-keepsake-open.png" alt="Stage 4 Keepsake Card unsealed displaying two-paragraph letter, two-line signature, wax seal, PNG download, and WhatsApp share controls" width="860" />

<sub>Unsealed Keepsake Card (`1920x1080`) featuring `Dear My Friend,`, the full two-paragraph New Year message, two-line closing signature (`Warmly,` + `Silvio Christian, Joe`), balanced five-font picker, wax seal crest, PNG export, and WhatsApp sharing.</sub>

<br /><br />

<img src="img/08-mobile-observatory.png" alt="Mobile portrait 390x844 layout of Happy New Year Wonderland Observatory stage" width="320" />

<sub>Mobile portrait (`390x844`) responsive layout with zero horizontal overflow, tidy two-by-two top utility controls, centered headline and countdown, and full-width fireworks cinema framing.</sub>

</div>

---

## Audio System and Browser Autoplay

The audio subsystem (`src/audio/celebrationAudio.ts`) uses a hybrid design that guarantees instant, zero-latency celebratory music and sound effects without ever depending on external streaming APIs. Whenever the visitor clicks `Light Up the New Year & Start Music` on the entrance curtain, the engine creates or resumes a Web Audio `AudioContext`, routes both the music bus and SFX bus through a `DynamicsCompressorNode`, and begins looping immediately. That soft compressor (`threshold: -10`, `knee: 12`, `ratio: 4`, `attack: 0.005`, `release: 0.12`) allows music and layered fireworks bursts to play boldly at high volume without harsh digital clipping or speaker distortion.

Three selectable music tracks are cycled via the `Next Song` button inside the top navigation bar. The default track (`Auld Lang Syne (Music Box)`) synthesizes delicate bell tones with subtle triangle overtones and warm lower pads directly inside the browser. The second track (`Midnight Starlight Waltz`) plays an original 3/4 waltz melody tailored for calm rooftop ambiance. The third track (`Classic Auld Lang Syne`) streams the bundled local `public/audio/auld-lang-syne.ogg` file at `0.95` volume with automatic fallback to the synthesized music box if playback fails. Alongside the music, bespoke synthesized sound effects power every interactive moment including bistro bulb chimes, firework launch whistles, crackling burst thumps, lantern whooshes, envelope opening triads, and playful mascot arpeggios.

| Bus or Control | Level / Configuration | Purpose |
|---|---|---|
| **Master Gain** | `1.0` into `DynamicsCompressorNode` | Full, clear playback loudness without harsh clipping on overlapping bursts |
| **Music Gain** | `0.95` | Rich foreground balance for synthesized Music Box and Midnight Waltz melodies |
| **SFX Gain** | `1.0` | Crisp fireworks thumps, whistles, chimes, whooshes, and envelope triads |
| **Bundled OGG Track** | `volume = 0.95`, `loop = true` | Classic acoustic rendition of Auld Lang Syne served locally from `public/audio/` |

---

## Architecture and Rendering Pipeline

The application keeps component state simple, predictable, and tightly scoped around four stage views mounted conditionally inside `App.tsx`. Cross-stage state such as the active stage ID, customized greeting card payload, opened lantern IDs, music playback snapshot, motion pause flag, and transient status toast lives at the root so switching tabs preserves user progress without unnecessary global stores or external state libraries. Pure utility modules handle date math (`countdown.ts`), URL serialization (`cardParams.ts`), localStorage persistence (`wishesStorage.ts`), base-path resolution (`assetUrl.ts`), and high-resolution PNG card export (`cardExport.ts`).

```mermaid
flowchart TB
    subgraph Root[App.tsx Root State]
        STAGE[activeStage<br/>observatory / lanterns / lounge / keepsake]
        CARD[sharedGreeting<br/>URL params + live edits]
        LANTERNS[openedLanternIds<br/>in-memory session state]
        MOTION[motionPaused<br/>prefers-reduced-motion sync]
        AUDIO[audioState<br/>celebrationAudio subscriber]
    end

    subgraph Layers[Ambient & Decorative Layers]
        FW[FireworksCanvas.tsx<br/>z-0 ambient + z-30 interactive]
        DEC[GalaDecorations.tsx<br/>skyline, bulbs, lanterns, boat]
    end

    subgraph Stages[Four Interactive Theater Stages]
        S1[StageObservatory.tsx<br/>Countdown + 3 MP4 Scenes]
        S2[StageLanterns.tsx<br/>6 Wishes + localStorage Wall]
        S3[StageLounge.tsx<br/>3 Distinct Videos + 3 Mascots]
        S4[StageKeepsake.tsx<br/>Sealed Card + PNG + WhatsApp]
    end

    Root --> Layers
    Root --> Stages
    S4 --> EXPORT[cardExport.ts<br/>Canvas PNG + SVG Wax Seal]
    S2 --> STORAGE[wishesStorage.ts<br/>localStorage persistence]
    S1 --> TIMER[countdown.ts<br/>Upcoming Jan 1 Target]
```

### Interaction and Personalization Sequence

```mermaid
sequenceDiagram
    actor Visitor
    participant Curtain as EntranceCurtain
    participant Audio as celebrationAudio
    participant App as App.tsx
    participant Keepsake as StageKeepsake
    participant Export as cardExport.ts

    Visitor->>Curtain: Click Light Up the New Year & Start Music
    Curtain->>Audio: unlockAndStartMusic()
    Audio-->>Curtain: AudioContext active + compressor live
    Curtain->>App: Dismiss curtain + launch opening salvo
    Visitor->>App: Navigate to Stage 4 Keepsake Card
    App->>Keepsake: Render sealed envelope (default false)
    Visitor->>Keepsake: Click Unseal Envelope
    Keepsake->>Audio: playEnvelopeOpen()
    Keepsake-->>Visitor: Reveal 2-paragraph card + 2-line signature
    Visitor->>Keepsake: Click Download PNG Card / Share on WhatsApp
    Keepsake->>Export: renderCardToPngDataUrl() (await document.fonts.ready)
    Export-->>Keepsake: High-resolution PNG with exact SVG wax seal
```

---

## Tech Stack

| Category | Technology | Version | Purpose |
|---|---|---|---|
| **UI Framework** | [React](https://react.dev/) | `^19.0.0` | Component architecture, accessible modals, and stage navigation state |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | `^5.7.3` | Strict typing across state, props, utilities, and data catalogs |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | `^4.0.9` | Utility-first responsive layout paired with custom gala CSS animations |
| **Motion** | [GSAP](https://gsap.com/) + `@gsap/react` | `^3.12.7` / `^2.1.2` | Floating lantern drift, mascot bounce feedback, and card tilt (`quickTo`) |
| **Build Tool** | [Vite](https://vite.dev/) | `^6.2.0` | Fast HMR development server, base-path-safe builds, and static bundling |
| **Testing** | [Vitest](https://vitest.dev/) | `^3.0.7` | Automated unit tests for countdown math, URL sanitization, and helpers |
| **Graphics & Audio** | HTML5 Canvas 2D + Web Audio API | Native | Dual-layer fireworks engine, PNG card renderer, and compressed synth audio |
| **Typography** | Google Fonts | Web | Playfair Display, Great Vibes, Dancing Script, Caveat, Cormorant Garamond, Plus Jakarta Sans, JetBrains Mono |

---

## Project Structure

```text
happy-new-year-wonderland/
├── img/                                  # HD README screenshots (7 Full-HD + 1 mobile)
│   ├── 01-entrance-curtain.png
│   ├── 02-observatory-hero.png
│   ├── 03-lanterns-terrace.png
│   ├── 04-lantern-modal.png
│   ├── 05-lounge-cinema.png
│   ├── 06-keepsake-sealed.png
│   ├── 07-keepsake-open.png
│   └── 08-mobile-observatory.png
├── public/
│   ├── audio/
│   │   └── auld-lang-syne.ogg            # Bundled classic New Year song (1.9 MB)
│   └── media/                            # 6 MP4 fireworks reels, posters, GIFs, SVGs, photos
├── src/
│   ├── audio/
│   │   └── celebrationAudio.ts           # Web Audio synth, compressor, OGG track & SFX
│   ├── components/
│   │   ├── EditCardModal.tsx             # Quick modal editor for To, From, and Message
│   │   ├── EntranceCurtain.tsx           # Initial invitation overlay unlocking browser audio
│   │   ├── FireworksCanvas.tsx           # Dual-layer ambient & interactive fireworks canvas
│   │   ├── GalaDecorations.tsx           # Skylines, lights, lanterns, ornaments, harbor boat
│   │   ├── GalaTopBar.tsx                # Stage tabs & fixed-width utility controls
│   │   ├── Icons.tsx                     # Crisp inline SVG glyphs and wax seal crest paths
│   │   ├── StageKeepsake.tsx             # Sealed envelope, card studio, PNG & WhatsApp share
│   │   ├── StageLanterns.tsx             # 6 interactive lanterns + localStorage wish wall
│   │   ├── StageLounge.tsx               # 3 distinct videos + 3 interactive mascots
│   │   └── StageObservatory.tsx          # Countdown + 3 click-to-toggle fireworks reels
│   ├── data/
│   │   └── greetings.ts                  # Video reels, mascots, wishes, moods, fonts, seals
│   ├── utils/
│   │   ├── __tests__/core.test.ts        # Vitest unit tests (4/4 passing)
│   │   ├── assetUrl.ts                   # import.meta.env.BASE_URL safe asset resolver
│   │   ├── cardExport.ts                 # Offscreen Canvas PNG renderer with SVG wax seals
│   │   ├── cardParams.ts                 # Default card data, URL query parser & serializer
│   │   ├── countdown.ts                  # Upcoming January 1 midnight target calculator
│   │   └── wishesStorage.ts              # Safe localStorage reader/writer for user wishes
│   ├── App.tsx                           # Root theater state, stage routing & toast status
│   ├── index.css                         # Keyframes, motion-paused overrides & base styles
│   ├── main.tsx                          # React 19 entry point
│   └── vite-env.d.ts                     # Vite client TypeScript definitions
├── index.html                            # Document metadata & Google Fonts links
├── package.json                          # Project dependencies and npm scripts
├── tsconfig.json                         # TypeScript project configuration
├── vite.config.ts                        # Vite configuration
└── README.md                             # Project documentation
```

---

## Bundled Media and Audio Inventory

Every bundled media file lives locally inside `public/` and stays well below `5 MB` so static builds deploy rapidly and push cleanly to Git repositories without external CDN failures. Observatory and Lounge each feature three completely separate transcoded H.264 MP4 celebration clips paired with crisp JPEG poster frames, complemented by high-resolution festival photography, looping fireworks GIFs, custom layered SVG mascots, and the classic acoustic audio track.

| Asset File | Type | Size | Used In |
|---|---|---|---|
| `public/audio/auld-lang-syne.ogg` | OGG Audio | `1897.9 KB` | Audio track option 3 (`Classic Auld Lang Syne`) |
| `public/media/fireworks-summer.mp4` + `poster-summer.jpg` | MP4 + JPG | `1677.4 KB` / `59.8 KB` | Stage 1 Observatory (`Grand Finale`) |
| `public/media/fireworks-malta.mp4` + `poster-malta.jpg` | MP4 + JPG | `350.7 KB` / `21.1 KB` | Stage 1 Observatory (`Harbor Festival`) |
| `public/media/fireworks-buenos-aires.mp4` + `poster-buenos-aires.jpg` | MP4 + JPG | `496.5 KB` / `17.3 KB` | Stage 1 Observatory (`City Skyline`) |
| `public/media/lounge-nagaoka.mp4` + `poster-lounge-nagaoka.jpg` | MP4 + JPG | `1137.0 KB` / `32.2 KB` | Stage 3 Lounge (`Nagaoka Starmine`) |
| `public/media/lounge-sparklers.mp4` + `poster-lounge-sparklers.jpg` | MP4 + JPG | `1191.4 KB` / `28.7 KB` | Stage 3 Lounge (`Tokyo Sparklers`) |
| `public/media/lounge-rome.mp4` + `poster-lounge-rome.jpg` | MP4 + JPG | `506.7 KB` / `6.2 KB` | Stage 3 Lounge (`Rome Horizon`) |
| `public/media/fireworks-loop.gif` | GIF | `952.7 KB` | Stage 2 Lantern wish modals |
| `public/media/sparkler-loop.gif` | GIF | `2854.6 KB` | Stage 2 Lantern wish modals |
| `public/media/ny-sky-lanterns.jpg` | JPG | `354.7 KB` | Stage 2 Lantern Terrace banner & modal |
| `public/media/ny-skyline-fireworks.jpg` | JPG | `398.0 KB` | Stage 2 Lantern wish modal |
| `public/media/ny-paris-toast.jpg` | JPG | `70.7 KB` | Keepsake & celebration reference imagery |
| `public/media/mascot-bear.svg` | SVG | `4.7 KB` | Stage 3 Lounge (`Barnaby Bear`) |
| `public/media/mascot-clock.svg` | SVG | `3.3 KB` | Entrance Curtain & Stage 3 (`Tickton Watch`) |
| `public/media/mascot-toast.svg` | SVG | `3.4 KB` | Stage 3 Lounge (`The Midnight Toast`) |

---

## Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) **18+ or 20+ LTS** (bundled with `npm`)
* Any modern desktop or mobile browser supporting HTML5 Canvas, MP4 H.264 video playback, and Web Audio API

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/viochris/happy-new-year-wonderland.git
cd happy-new-year-wonderland

# 2. Install project dependencies
npm install

# 3. Start the local Vite development server
npm run dev
```

Open the local URL printed by Vite in your terminal (by default `http://localhost:5173/`) to explore all four stages live with hot module replacement enabled. No environment variables, API keys, or external backend services are required to run, customize, or build the project.

---

## Available Scripts and Testing

| Command | Description |
|---|---|
| `npm run dev` | Starts the Vite development server with instant Hot Module Replacement |
| `npm run typecheck` | Runs strict TypeScript validation (`tsc --noEmit`) without emitting build artifacts |
| `npm test` | Runs the Vitest unit test suite (`4/4` tests passing in `src/utils/__tests__/core.test.ts`) |
| `npm run build` | Compiles TypeScript (`tsc -b`) and bundles the production app into `dist/` |
| `npm run preview` | Serves the compiled `dist/` production bundle locally for final verification |

---

## Production Build and Deployment

Building for production compiles strict TypeScript checks first and outputs a self-contained static bundle inside `dist/` containing HTML, minified CSS, JavaScript chunks, and every asset copied from `public/`. Because every media and audio path resolves through `assetUrl()` using `import.meta.env.BASE_URL`, the compiled site runs accurately whether hosted at a domain root or inside a nested repository subpath. You can deploy `dist/` straight to Vercel, Netlify, Cloudflare Pages, or GitHub Pages using `npm run build` as the build command and `dist` as the publish directory without provisioning any server runtime or database.

```bash
# Run typecheck, unit tests, and production bundle
npm run typecheck && npm test && npm run build

# Preview the final production bundle locally
npm run preview
```

---

## Design Challenges and Solutions

| # | Challenge | Solution |
|---|---|---|
| 1 | **Web audio and music sounding far too quiet behind browsers.** Initial gain scaling multiplied `0.4` music gain by `0.24` note peaks and `0.85` master gain, leaving music barely audible. | Boosted `masterGain` to `1.0`, `musicGain` to `0.95`, `sfxGain` to `1.0`, and `oggElement.volume` to `0.95`, routing everything through a soft `DynamicsCompressorNode` for bold, distortion-free loudness. |
| 2 | **Duplicate celebration videos between Observatory and Lounge.** Earlier builds reused the Malta and Summer fireworks reels inside Champagne Lounge. | Sourced, downloaded, and transcoded three brand-new landscape Wikimedia Commons clips (`Nagaoka Starmine`, `Tokyo Sparklers`, `Rome Horizon`) under `1.2 MB` each with matching JPEG posters. |
| 3 | **Lounge cinema tabs wrapping onto a second line on long titles.** Switching to `Nagaoka Starmine` pushed the `flex-wrap` button row downward and caused vertical layout jumping. | Stacked the scene title cleanly on row 1 and placed the three buttons inside a fixed `grid-cols-3` bar directly underneath so tab positions never move when switching clips. |
| 4 | **Exported PNG card mismatching the web card and wax seal.** Initial Canvas exports used simplified shapes and skipped waiting for loaded Google Fonts. | Rewrote `cardExport.ts` asynchronously to await `document.fonts.ready`, match rounded gradient card framing and postmarks, preserve two-line signatures, and rasterize exact SVG crest paths from `Icons.tsx`. |
| 5 | **Outer gutter ornaments overlapping content at `1280px` width.** Hanging SVG ornaments crowded the edges of centered stage cards on medium laptops. | Scoped side-gutter ornament columns strictly to `min-[1360px]:flex` so widescreen displays enjoy rich perimeter depth while smaller laptops and phones stay crisp and unobstructed. |
| 6 | **Toggle buttons shifting horizontally when switching labels.** Changing between `Play Music` / `Pause Music` and `Pause Motion` / `Resume Motion` nudged adjacent top-bar buttons. | Locked desktop button widths (`sm:w-[116px]` and `sm:w-[118px]`) in `GalaTopBar.tsx` so toggling audio or motion produces zero horizontal shift. |
| 7 | **Unsealed lanterns resetting on tab switches.** Storing `openedIds` locally inside `StageLanterns.tsx` wiped progress whenever visitors moved to another stage. | Lifted `openedLanternIds` up to `App.tsx` in-memory React state so opened lanterns stay `Unsealed` during navigation and naturally re-seal on browser refresh. |
| 8 | **Inline colons and awkward line wrapping on the entrance curtain.** Shortening the opening description shrank it from three balanced lines down to two, and inline colons broke the natural tone. | Restored the full descriptive phrasing using `stops with real fireworks scenes...` and glued `New&nbsp;Year&nbsp;card.` together inside `max-w-lg` for three crisp, balanced lines. |

---

## Accessibility and Quality Verification

Accessibility and visual responsiveness have been verified carefully across the entire theater instead of being added as an afterthought. Every interactive modal (`EntranceCurtain`, `StageLanterns` wish dialog, and `EditCardModal`) announces semantic dialog attributes, supports keyboard `Escape` dismissal, and returns focus cleanly to the triggering element after closing. Decorative background SVGs, twinkling stars, rising lanterns, harbor boats, and foreground sparkler canvases mark themselves `aria-hidden="true"` and `pointer-events-none` so screen readers and pointer interactions stay focused exclusively on meaningful greeting controls.

All animations respect both the OS-level `prefers-reduced-motion` media query and the manual `Pause Motion` toggle inside the top bar, stopping keyframe CSS animations, canvas rockets, video autoplay loops, and GSAP floating tweens simultaneously. Automated checks confirm zero TypeScript compilation errors, four passing Vitest unit tests, zero em dashes or en dashes across `23` scanned source files, and clean production bundling. Live browser checks across desktop (`1920x1080`, `1440x900`) and mobile (`390x844`) confirm zero console errors, zero failed HTTP media requests, and zero horizontal overflow.

---

## Known Limitations

* **Client-only wish wall persistence.** Sky lanterns released on Stage 2 save strictly inside the current browser's `localStorage`, meaning wishes submitted on one phone or laptop do not appear automatically on other visitors' devices without a shared backend database.
* **No live Open Graph server rendering for custom URLs.** Because the site compiles to a pure static SPA, sharing a personalized `?to=&from=&msg=` link works seamlessly once opened in a browser, while chat crawlers only read static default metadata rather than dynamically rendering each recipient's custom card image on a server.
* **Unused Three.js dependency in `package.json`.** Early prototypes featured a Three.js crystal ball scene that was replaced with real worldwide fireworks MP4 video reels for richer atmosphere and smaller JS bundles (`~400 KB` total). The `three` and `@types/three` packages remain harmlessly listed in `package.json` and can be removed in a future cleanup release.
* **Browser speech synthesis voice differences.** The `Read Aloud` button on Stage 4 relies on the visitor's native `window.speechSynthesis` API, so voice tone, pacing, and availability vary naturally across Windows, macOS, Android, and iOS devices.

---

## Roadmap

### Completed in v1.0.0

- [x] Four-stage Midnight Gala theater architecture (`Observatory`, `Lanterns`, `Lounge`, `Keepsake Card`)
- [x] Automatic upcoming January 1 live countdown in `tabular-nums` monospace
- [x] Six distinct H.264 MP4 celebration reels (`3` in Observatory, `3` in Lounge) with matching posters
- [x] Dual-layer HTML5 Canvas fireworks, shooting stars, interactive bistro bulb chimes, and harbor skyline decorations
- [x] Hybrid Web Audio engine with `DynamicsCompressorNode` limiting, Music Box, Midnight Waltz, and bundled OGG track
- [x] Sealed-by-default Keepsake Card with 4 moods, 5 fonts, 4 SVG wax seals, accurate PNG export, and WhatsApp sharing
- [x] In-memory unsealed lantern tracking across tab switches plus `localStorage` personal wish wall
- [x] Full responsive verification across `1920x1080`, `1440x900`, `1280x720`, `768x1024`, and `390x844`

### Planned

- [ ] **Optional Shared Wish Wall Backend.** Connect Stage 2 lanterns to a lightweight serverless store (such as Supabase or Firebase) so friends can browse each other's glowing wishes in real time.
- [ ] **Dependency Cleanup.** Remove unused `three` and `@types/three` entries from `package.json` to keep installation size lean.
- [ ] **More Languages and Card Moods.** Add optional seasonal greetings and localized New Year templates while keeping typography and PNG exports synchronized.
- [ ] **Automated E2E Visual Regression Checks.** Add Playwright checks in CI covering all four stages, video playback, and card PNG export across mobile and desktop viewports.

---

## Troubleshooting

| Problem | Likely Cause and Fix |
|---|---|
| **Music stays silent after opening the page** | Browsers block unmuted audio until you interact with the page. Click `Light Up the New Year & Start Music` on the entrance curtain, or toggle `Play Music` in the top navigation bar. |
| **Fireworks or drifting lanterns appear frozen** | Check whether `Pause Motion` is toggled active in the top bar, or check your OS **Reduce Motion** accessibility preference which disables non-essential animation automatically. |
| **A lantern resets to sealed after refreshing** | That behavior is intentional. Opened terrace lanterns persist while switching between tabs during the same session and reset cleanly on a full page refresh, whereas personal wishes submitted on the right form remain saved in `localStorage`. |
| **Videos do not load when double-clicking `index.html`** | Opening static ES modules over `file://` blocks local fetches and audio. Always serve the project through `npm run dev` or `npm run preview`. |
| **WhatsApp opens without attaching the PNG card on desktop** | Desktop browsers generally do not expose Web Share API file sharing (`navigator.canShare`), so the button gracefully falls back to `wa.me/?text=` with your complete personalized greeting text and link. Use `Download PNG Card` on desktop to attach the image manually. |
| **`git push` prompts fail inside a non-interactive terminal** | Run `git push -u origin main` inside your normal interactive terminal so Git Credential Manager can complete authentication cleanly. |

---

## Contributing

Contributions, visual polish ideas, and bug reports are always welcome. To keep the celebration experience cohesive, please avoid introducing mini-games, arcade scoreboards, portfolio grids, or em/en dashes inside user-facing copy when proposing changes.

1. Fork the repository and create a dedicated feature branch (`git checkout -b feature/your-idea`).
2. Make your focused changes and verify `npm run typecheck`, `npm test`, and `npm run build` all pass cleanly.
3. Commit with a clear English message and open a pull request explaining what changed and how it was tested.

---

## License

This project is open source and maintained by [@viochris](https://github.com/viochris). Media assets sourced from Wikimedia Commons remain governed by their respective Creative Commons / Public Domain licenses.

---

<div align="center">

**Happy New Year Wonderland** · *Built by Silvio Christian, Joe with vibe coding*

**[GitHub Repository](https://github.com/viochris/happy-new-year-wonderland)** · **[Overview](#overview)** · **[Screenshots](#screenshots)** · **[Getting Started](#getting-started)**

</div>
