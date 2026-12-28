import type { StaticImageData } from "next/image";
import bite from "@media/chained-up-audio/bite.webp";
import cadence from "@media/chained-up-audio/cadence.webp";
import hub from "@media/chained-up-audio/hub.webp";
import inhale from "@media/chained-up-audio/inhale.webp";
import recoil from "@media/chained-up-audio/recoil.webp";
import stash from "@media/chained-up-audio/stash.webp";
import velvet from "@media/chained-up-audio/velvet.webp";
import weld from "@media/chained-up-audio/weld.webp";
import dtHome from "@media/dame-terminal/home.webp";
import dtInstagram from "@media/dame-terminal/instagram.webp";
import dtReleases from "@media/dame-terminal/releases.webp";
import dtShows from "@media/dame-terminal/shows.webp";
import exam from "@media/kenning/exam.webp";
import learn from "@media/kenning/learn.webp";
import mastery from "@media/kenning/mastery.webp";
import practice from "@media/kenning/practice.webp";
import review from "@media/kenning/review.webp";
import today from "@media/kenning/today.webp";
import clubCrowd from "@media/music-by-dame/club-crowd.webp";
import concentrate from "@media/music-by-dame/concentrate.webp";
import feelTheStatic from "@media/music-by-dame/feel-the-static.webp";
import rebirth from "@media/music-by-dame/rebirth.webp";
import siteHome from "@media/music-by-dame/site-home.webp";
import siteMusic from "@media/music-by-dame/site-music.webp";
import siteProducts from "@media/music-by-dame/site-products.webp";
import spine from "@media/music-by-dame/spine.webp";
import spybar from "@media/music-by-dame/spybar.webp";
import stageBlue from "@media/music-by-dame/stage-blue.webp";
import dig from "@media/phrasewax/dig.webp";
import loop from "@media/phrasewax/loop.webp";
import wax from "@media/phrasewax/wax.webp";
import simmerPanel from "@media/simmer/panel.webp";
import simmerServers from "@media/simmer/servers.webp";
import simmerSlowDown from "@media/simmer/slow-down.webp";
import simmerThread from "@media/simmer/thread.webp";
import pickupRecord from "@media/syncopate/pickup-record.webp";
import pickupSend from "@media/syncopate/pickup-send.webp";
import syncDark from "@media/syncopate/sync-dark.webp";
import syncLight from "@media/syncopate/sync-light.webp";
import fxLanes from "@media/syncopate/timeline-fx-lanes.webp";
import chainedUpMark from "@media/chained-up-audio/mark.svg";
import chainedUpPreview from "@media/chained-up-audio/preview.webp";
import syncopateMark from "@media/syncopate/mark.svg";
import syncopatePreview from "@media/syncopate/preview.webp";
import phrasewaxMark from "@media/phrasewax/mark.svg";
import phrasewaxPreview from "@media/phrasewax/preview.webp";
import kenningMark from "@media/kenning/mark.svg";
import kenningPreview from "@media/kenning/preview.webp";
import simmerMark from "@media/simmer/mark.svg";
import simmerPreview from "@media/simmer/preview.webp";
import dameTerminalMark from "@media/dame-terminal/mark.svg";
import dameTerminalPreview from "@media/dame-terminal/preview.webp";
import dameMark from "@media/dame/mark.svg";
import damePreview from "@media/dame/preview.webp";

export type Shot = {
  img: StaticImageData;
  alt: string;
  name?: string;
  caption?: string;
  /** Which part stays in view when a 16:9 frame crops the image, as a CSS object-position. Defaults to the top. */
  focus?: string;
};

export const groups = ["Audio and music", "Operations and IT"] as const;

export type Project = {
  slug: string;
  title: string;
  group: (typeof groups)[number];
  year: string;
  role: string;
  stack: string;
  spotlight: string;
  summary: string;
  /** Full technical lead for detail views and case study header. */
  intro: string;
  /** Concrete engineering & product highlights shown in gallery detail view. */
  highlights: string[];
  /** The logo without its app-icon background, for use on the brand colors in globals.css. */
  mark: StaticImageData;
  /** 16:9 still shown until playback starts. */
  preview: StaticImageData;
  cover: Shot;
  /** Set when public/media/<slug>/intro.mp4 exists. */
  video?: true;
  /** Shown under the cover when a screenshot needs explaining. */
  note?: string;
  facts: [term: string, detail: string][];
  download?: { app: string; details: string; note: string; updates: string };
  /** The first is the primary action button. */
  links: { label: string; href: string }[];
  sections: { title: string; body: string; shots: Shot[] }[];
};

/** The video and every screenshot, each with the text to show under it. */
export type Media = Shot & { label: string; text: string; video?: string };

export function getMedia(project: Project): Media[] {
  const video = `/media/${project.slug}/${project.video ? "intro" : "preview"}.mp4`;
  const shots = [project.cover, ...project.sections.flatMap((section) => section.shots)];
  return [
    { img: project.preview, alt: "", label: "Overview", text: project.spotlight, video },
    ...shots.map((shot) => ({ ...shot, label: shot.name ?? project.title, text: shot.caption ?? "" })),
  ];
}

/** Links that download a file from this site instead of opening another one. */
export const isDownload = (href: string) => href.startsWith("/download/");

/** Show the Mac setup instructions before visitors download from a project card. */
export function projectLinkHref(project: Project, href: string) {
  return project.download && isDownload(href) ? `/work/${project.slug}#download` : href;
}

export const projects: Project[] = [
  {
    slug: "chained-up-audio",
    mark: chainedUpMark,
    preview: chainedUpPreview,
    title: "Chained Up Audio",
    video: true,
    group: "Audio and music",
    year: "2026",
    role: "C++17 / JUCE plug-in suite & macOS Hub",
    stack: "C++17, JUCE, Tauri, React",
    spotlight: "Seven C++ Mac plug-ins for producers covering resonance, low-end phase and glue, transients, risers, vocal warping, and sample digging.",
    summary:
      "Seven real-time AU/VST3 plug-ins built in C++17 and JUCE for club low end, resonance control, vocal warping, and sample browsing, shipped via a native macOS Audio Hub.",
    intro:
      "A complete suite of seven macOS audio plug-ins engineered in C++17 and JUCE specifically for bass-heavy electronic production. Five target club mixing problems (dynamic resonance suppression, kick-to-bass phase alignment, sub/mid glue compression, band-targeted transient shaping, and tempo-synced reverse reverb risers) and two accelerate writing (tempo-locked vocal warping and unified Splice/iCloud/local sample digging). A companion Tauri + React Audio Hub handles one-click AU/VST3 installs, updates, and licensing.",
    highlights: [
      "Real-time DSP visualization in every plug-in: live FFT notches, kick/bass phase clash scopes, sub-top cohesion meters, and scrolling transient strips.",
      "Surgical low-end control: Velvet (dynamic resonance), Recoil (auto-phase sidechain ducking with 20 ms lookahead), Weld (phase-locked crossover glue), and Bite (band-split transient shaper).",
      "Writing tools that stay in DAW tempo: Cadence warps vocals with Vocal Pro/Solo/Complex modes and pitch/formant lock; Stash indexes Splice, iCloud, and local drives with direct drag-out WAV.",
      "Native Apple silicon Audio Hub manages AU + VST3 installation, rescans, presets, and lifetime license activation from a single desktop window.",
    ],
    cover: {
      img: hub,
      name: "Audio Hub",
      caption:
        "Install and update all seven plug-ins from one Mac app. Velvet is selected here, with its formats, version, and a live preview.",
      alt: "Chained Up Audio Hub with Velvet selected: installation details, AU/VST3 formats, live spectrum preview, and the full plug-in roster below",
    },
    facts: [
      ["Formats", "AU and VST3 (macOS universal)"],
      ["Platform", "macOS, Apple silicon Hub installer"],
      ["Pricing", "Free with lifetime key requested inside the Hub"],
      ["Architecture", "C++17 & JUCE DSP core, Tauri + React desktop Hub"],
    ],
    download: {
      app: "Chained Up Audio Hub",
      details: "Needs a Mac with Apple silicon (M1 or later).",
      note: "All 7 plugins come inside. To unlock them, click Activate Key, then Request Code, and send the email. Dame replies with a free lifetime code.",
      updates: "New versions of the plugins come out regularly, so keep them up to date. Open the Hub to see what’s new, then click Update on each plugin.",
    },
    links: [{ label: "Download for Mac", href: "/download/chained-up-audio" }],
    sections: [
      {
        title: "Five tools built for club low end",
        body: "Club mixes break in the sub, low-mid, and harsh upper-mid bands. Each mixing plug-in pairs real-time spectral or waveform metering directly with low-latency C++17 processing so you can see exactly where kick and bass cancel, where resonances spike, or how much attack is being shaved off.",
        shots: [
          {
            img: velvet,
            name: "Velvet",
            caption:
              "Dynamic resonance suppressor with adjustable low/high cut bounds, soft/hard knee shaping, L/R or M/S routing, and live spectral notch tracking.",
            alt: "Velvet spectrum with blue notches carving resonant peaks between 500 Hz and 6.54 kHz",
          },
          {
            img: recoil,
            name: "Recoil",
            caption:
              "Spectral kick-to-bass sidechain ducking with automatic phase alignment, crossover split (duck below 320 Hz), up to 20 ms lookahead, and a real-time pre/post clash meter.",
            alt: "Recoil ducking curve over kick and bass waveforms with live pre/post phase clash readout",
          },
          {
            img: weld,
            name: "Weld",
            caption:
              "Phase-locked sub and top-bass glue compressor featuring an adjustable crossover (110 Hz), harmonic bridge, mono-sub stereo taper, and a live cohesion readout.",
            alt: "Weld displaying phase-locked sub and top bass waveforms, crossover bridge, and 93% cohesion meter",
          },
          {
            img: bite,
            name: "Bite",
            caption:
              "Frequency-targeted transient shaper with cut/boost modes, L/R and M/S processing, short/medium/long/hi-res detection windows, and a live scrolling transient activity strip.",
            alt: "Bite frequency graph with high-frequency transient cut curve and scrolling transient activity lane",
          },
          {
            img: inhale,
            name: "Inhale",
            caption:
              "Tempo-synced reverse reverb riser and impact generator with Shimmer space, tension/sweep/gap shaping, rhythmic gate/ramp modulation, and drag-to-DAW WAV export.",
            alt: "Inhale building a 1-bar shimmer reverse reverb swell into a hit with spectrum metering",
          },
        ],
      },
      {
        title: "Two writing tools that stay on the grid",
        body: "Built for the early stage of a track when an acapella drifts off BPM or your sample library is scattered across Splice, iCloud Drive, and local drives.",
        shots: [
          {
            img: cadence,
            name: "Cadence",
            caption:
              "DAW-synced vocal warping with Vocal Pro, Solo, and Complex engines, grid-snapped warp markers, tighten/swing/phase nudge controls, pitch/formant lock, and direct WAV drag export.",
            alt: "Cadence warping a 4-bar vocal take from 120 to 128 BPM with locked grid markers",
          },
          {
            img: stash,
            name: "Stash",
            caption:
              "Unified sample browser indexing Splice, iCloud Drive, and local folders across Author, Pack, Folder, Type, Subtype, BPM, and Key with tempo-synced auditioning and drag-out export.",
            alt: "Stash sample browser filtering loops by author, pack, BPM, and key with live waveform preview",
          },
        ],
      },
    ],
  },
  {
    slug: "syncopate",
    mark: syncopateMark,
    preview: syncopatePreview,
    title: "Syncopate",
    video: true,
    group: "Audio and music",
    year: "2026",
    role: "Mac reel editor and DAW recorder plug-in for producers and DJs",
    stack: "Swift 6, SwiftUI, AVFoundation, Whisper",
    spotlight: "Drop in a phone clip and Syncopate finds the matching spot in your track, swaps in the clean audio, and exports a 9:16 reel with captions and beat-synced effects.",
    summary:
      "A free Mac reel editor for producers and DJs. Drop in a phone clip and it finds the matching section of your track, replaces the phone audio with the clean bounce, and exports a 9:16 video for Reels, TikTok, or Shorts with captions, effects, and an opening hook.",
    intro:
      "Phone clips from the studio or the booth usually have bad audio, while the clean bounce sits in a folder on your Mac. Syncopate watches a drop folder for new clips, matches the camera audio against your bounces, and lines up the right one to sub-millisecond accuracy. On clips over 45 seconds it also corrects the slow drift between the phone and recorder clocks. From there you trim to the beat, add captions and effects, and export at up to 4K with loudness matched to −14 or −12 LUFS. Its companion plug-in, Pickup, records your DAW screen, master audio, camera, and mic together, so those takes need no syncing.",
    highlights: [
      "Finds where a clip sits in the full track and links the clean audio on its own. You can still nudge by ±1 ms or ±1 frame, and Club mode blends some room sound back in for live sets.",
      "Detects BPM from 85 to 175 and the drop, snaps trims to the beat, and suggests up to three highlight cuts. Multicam Beat-Cut switches between 2 to 4 camera angles in time with the track.",
      "Transcribes captions on the Mac with Apple Speech or Whisper in 12 animated styles, and stacks 14 effects, including zoom punch, RGB split, and VHS grain, on their own timeline lanes.",
      "Reframes 16:9 footage to 9:16 by following faces and people, exports up to three hook variants for Trial Reels, and sends FCPXML to Final Cut Pro, DaVinci Resolve, or Premiere Pro.",
    ],
    cover: {
      img: syncDark,
      name: "Editor",
      caption:
        "Clips wait on the left, the 9:16 preview shows captions as you edit, and effects stack on the timeline below. Sync controls sit on the right.",
      alt: "Syncopate dark mode interface showing clip queue, vertical preview with captions, sub-millisecond audio sync controls, and stacked FX timeline",
    },
    facts: [
      ["Components", "Native macOS editor + Pickup VST3/AU DAW recorder"],
      ["Platform", "macOS 15+, Apple silicon"],
      ["Pricing", "Free"],
      ["Stack", "Swift 6, SwiftUI, AVFoundation, on-device Whisper"],
    ],
    download: {
      app: "Syncopate",
      details: "Needs a Mac with Apple silicon (M1 or later) and macOS 15 or later.",
      note: "Free. Syncopate Pickup comes inside. Turn it on in Settings, then restart your DAW.",
      updates: "New versions of Syncopate come out regularly, so keep it up to date. It checks by itself, or you can choose Check for Updates in the Syncopate menu.",
    },
    links: [
      { label: "Download for Mac", href: "/download/syncopate" },
      { label: "Read more on GitHub", href: "https://github.com/musicbydame/syncopate" },
    ],
    sections: [
      {
        title: "Beat-locked timeline and stacked FX",
        body: "Syncopate detects tempo and drop positions automatically so trims, captions, and visual cuts snap directly to the musical grid instead of hunting through frames. Preset workflows speed up studio breakdowns, DJ booth moments, and talking-head reels.",
        shots: [
          {
            img: fxLanes,
            focus: "left",
            name: "Multi-lane FX timeline",
            caption:
              "Video, synced master waveform, transcribed Whisper caption blocks, and three stacked effect lanes snapped directly to the beat grid.",
            alt: "Timeline with video, synced master waveform, captions, and three stacked beat-snapped FX lanes",
          },
        ],
      },
      {
        title: "Pickup: capture everything from the master bus",
        body: "Instead of juggling OBS, screen recordings, voice memos, and DAW bounces, Pickup sits last on your master channel as a VST3 in Ableton Live. An Audio Unit for Logic Pro is included but not yet tested in Logic itself. Pickup records your screen, camera, mic, and stereo 48 kHz / 24-bit master audio in lockstep with automatic voice ducking and take markers.",
        shots: [
          {
            img: pickupRecord,
            name: "Pickup capture",
            caption:
              "1080p 60fps Ableton Live capture with webcam picture-in-picture, mic gain, -12 dB automatic music ducking, live master/mic meters, and take markers.",
            alt: "Pickup recording an Ableton Live session with camera inset, mic ducking settings, and real-time stereo meters",
          },
          {
            img: pickupSend,
            name: "One-click handoff",
            caption:
              "Finished vertical takes frame the camera above the DAW session and jump straight into Syncopate for captions and cuts.",
            alt: "Completed vertical take in Pickup framed with camera over the DAW session and a Send to Syncopate button",
          },
        ],
      },
      {
        title: "Light mode and pro NLE handoff",
        body: "Full Premiere-style keyboard transport (J, K, L), native light and dark themes, and clean FCPXML export whenever a cut needs color grading or deeper finishing in Final Cut Pro, Resolve, or Premiere.",
        shots: [
          {
            img: syncLight,
            name: "Light interface",
            caption: "The same Syncopate workspace in light mode for daytime studio editing.",
            alt: "Syncopate editor interface rendered in light mode",
          },
        ],
      },
    ],
  },
  {
    slug: "phrasewax",
    mark: phrasewaxMark,
    preview: phrasewaxPreview,
    title: "Phrasewax",
    video: true,
    group: "Audio and music",
    year: "2026",
    role: "Rust & Tauri 2 crate-digging desktop app",
    stack: "Rust, Tauri 2, Python, librosa, SQLite",
    spotlight: "Dig through disco, soul, and early house records. Find the key and tempo locally, then drag a loop straight into your session.",
    summary:
      "A local-first macOS sample digger built with Rust, Tauri 2, and librosa that shuffles obscure disco, soul, funk, and early house cuts from YouTube, measures BPM and key on-device, and drags beat-snapped loops straight into your DAW.",
    intro:
      "Digging for obscure records on YouTube usually means jumping across tabs, guessing tempo by ear, recording system audio, and losing track of where a sample came from. Phrasewax brings crate digging into one fast desktop workflow: filter by style, decade, tempo, and key; audition records pitched to your project BPM like a turntable; isolate an 8-bar beat-snapped loop; and drag the WAV directly onto a DAW track with full source metadata saved.",
    highlights: [
      "Deep filtering across sample type (Acapella, Loop, Spoken, Break), genre (Disco, Soul, Funk, Gospel, Latin, Early House, R&B, Reggae, Dub), decade (50s–00s), tempo slider, and major/minor key.",
      "On-device Python + librosa analysis measures BPM and musical key locally and maps an interactive waveform scrub bar.",
      "Turntable-style project tempo playback lets you audition obscure grooves at your track's exact BPM before exporting a trimmed 8-bar WAV.",
      "Local SQLite 'My Wax' archive stores every saved loop alongside its measured BPM, key, original YouTube source URL, and clearance notes.",
    ],
    cover: {
      img: dig,
      name: "Dig",
      caption:
        "Digging through soul, funk, and gospel from the 70s and 80s. This 1976 record has 819 views, and its tempo and key were measured on the Mac.",
      alt: "Phrasewax playing All Our Joy by The New Commitment, 106 BPM in D major, with style and decade filters on the left and the next record below",
    },
    note: "The screenshots show real records from the Phrasewax catalogue, with tempos and keys measured by the app; the intro video uses made-up ones. The saved clips and notes were set up for the screenshots. Artwork belongs to its owners.",
    facts: [
      ["Platform", "macOS, Apple silicon"],
      ["Pricing", "Free"],
      ["Status", "In private testing ahead of public release"],
      ["Architecture", "Rust + Tauri 2 shell, Python & librosa DSP, SQLite"],
    ],
    links: [{ label: "See it on musicbydame.com", href: "https://www.musicbydame.com/products" }],
    sections: [
      {
        title: "Dig, pitch-match, loop, and drag",
        body: "Filter down to a specific decade, key, or groove, shuffle through obscure uploads, mark an eight-bar region directly on the waveform, and drag the rendered WAV straight into Ableton or Logic without touching a file dialog.",
        shots: [
          {
            img: loop,
            name: "Beat-snapped loop selection",
            caption:
              "Eight bars from a 1982 South Dakota gospel record, snapped to the beat and played at 128 BPM to match a house track. Drag WAV sends the loop to the DAW.",
            alt: "An eight-bar loop selected on the waveform of a 1982 Reach Out Singers record, with playback set to 128 BPM",
          },
          {
            img: wax,
            name: "My Wax crate archive",
            caption:
              "Each saved clip keeps its tempo, key, notes, and a link back to the exact second on YouTube.",
            alt: "Saved clips in My Wax with cover art, tempo, key, source links, notes, and buttons to drag out the full WAV or the loop",
          },
        ],
      },
    ],
  },
  {
    slug: "kenning",
    mark: kenningMark,
    preview: kenningPreview,
    title: "Kenning",
    video: true,
    group: "Operations and IT",
    year: "2026",
    role: "Offline IT certification trainer, co-produced with Bo Hubbard",
    stack: "Tauri 2, React 19, TypeScript, SQLite",
    spotlight: "Co-produced with Bo Hubbard. Practice troubleshooting, reading logs, and configuring firewalls offline. I wrote the A+ course and built the missed-question review feature.",
    summary:
      "An open-source, offline-first desktop app co-produced with Bo Hubbard for CompTIA Security+, A+, and Network+ that trains real hands-on PBQs like firewall rules and log triage, scores readiness by exam domain, and rewrites missed questions.",
    intro:
      "Most IT exam prep tools train you to memorize multiple-choice phrasing rather than do the job. Co-produced with Bo Hubbard, Kenning is a free, open-source macOS and Windows desktop app built on Tauri 2, React 19, and SQLite with zero accounts or cloud lock-in. It drills authentic performance-based questions (PBQs)—writing ordered DMZ firewall rules, diagnosing logs, and sequencing incident response—while estimating your score against the 750 pass mark and regenerating fresh variants of every question you miss.",
    highlights: [
      "Hands-on Performance-Based Questions (PBQs) for Security+ (SY0-701), A+, and Network+ including top-to-bottom firewall ACL builders, network troubleshooting, and log analysis.",
      "Readiness & Domain Mastery engine estimates your score range against the 750 pass line and pinpoints the exact weighted exam domain costing the most points.",
      "Co-authored the CompTIA A+ curriculum and built the AI variant-rewrite pipeline that regenerates missed hands-on questions with fresh subnets, IPs, and shuffled answer logic so you cannot memorize your way past weak spots.",
      "100% local SQLite database with spaced-repetition Review queues, structured Learn lessons per objective, and full timed Exam simulations.",
    ],
    cover: {
      img: practice,
      name: "Practice",
      caption:
        "A hands-on Security+ question: set up DMZ firewall rules by choosing what each row allows or denies.",
      alt: "Kenning Practice screen showing a hands-on Security+ DMZ firewall rule PBQ with interactive allow/deny rows and question queue",
    },
    facts: [
      ["Co-produced with", "Bo Hubbard. I authored the A+ course and AI missed-question rewrite system"],
      ["Platforms", "macOS and Windows (offline-first, no account required)"],
      ["License", "Free and open source"],
      ["Stack", "Tauri 2, React 19, TypeScript, SQLite"],
    ],
    links: [
      { label: "Download for Mac", href: "/download/kenning-mac" },
      { label: "Download for Windows", href: "/download/kenning-windows" },
      { label: "Source on GitHub", href: "https://github.com/bubb4rd/kenning" },
      { label: "Bo Hubbard’s website", href: "https://bohubbard.xyz" },
    ],
    sections: [
      {
        title: "Know which domain costs you the exam",
        body: "Instead of generic percentage bars, Kenning weights every objective by its real CompTIA exam share, estimates your current score against 750, and highlights the single weakest objective to fix first.",
        shots: [
          {
            img: today,
            name: "Today dashboard",
            caption:
              "Surfaces due spaced-repetition cards, current estimated exam score, recent answer velocity, and your highest-leverage next study action.",
            alt: "Today screen displaying due cards, estimated score of 604, and recent study activity",
          },
          {
            img: mastery,
            name: "Weighted domain mastery",
            caption:
              "Breaks readiness down across all five weighted exam domains against a 75% target and flags the highest-weight gap (such as Security Operations at 28% of the exam) with a direct practice launch.",
            alt: "Mastery screen showing 604 readiness gauge, five weighted domain progress bars, and objective-level breakdowns",
          },
        ],
      },
      {
        title: "Learn, drill, and re-prove with fresh variants",
        body: "Every answer choice explains both why the right answer holds and why distractors fail. Miss a question and the AI rewrite engine returns a brand-new scenario with altered subnets, hosts, or rule orders so you have to actually understand the underlying concept.",
        shots: [
          {
            img: learn,
            name: "Learn by objective",
            caption: "Structured lessons mapped 1-to-1 to official exam objectives with live mastery tracking.",
            alt: "Learn screen pairing exam objective mastery bars with a lesson on securing computing resources",
          },
          {
            img: review,
            name: "Spaced-repetition review",
            caption: "Queues due concepts right before you forget them with instant answer rationale.",
            alt: "Review screen presenting a multiple-choice security question about payment APIs",
          },
          {
            img: exam,
            name: "Timed exam simulation",
            caption: "Full-length realistic exam simulation scored directly against the CompTIA pass threshold.",
            alt: "Exam simulation setup screen displaying a previous timed run score of 620",
          },
        ],
      },
    ],
  },
  {
    slug: "simmer",
    mark: simmerMark,
    preview: simmerPreview,
    title: "Simmer",
    video: true,
    group: "Operations and IT",
    year: "2026",
    role: "Native macOS menu bar utility",
    stack: "Swift 6, SwiftUI, AppKit",
    spotlight: "See which AI coding session is slowing down your Mac. Pause a build or stop a test run while keeping the conversation open.",
    summary:
      "Simmer tracks the CPU, memory, and GPU resources that AI coding agents use on your Mac, including the work they launch in the background.",
    intro:
      "A coding agent can look idle while eight test workers it started are busy. I built Simmer to trace that work back to the agent, project, or thread that started it. From the menu bar, you can see what’s running and decide which tasks to slow down, pause, or stop.",
    highlights: [
      "Three levels show how much CPU, memory, and GPU each agent is using, next to the total for the whole Mac.",
      "A minute-by-minute CPU history helps trace spikes that ended before you opened the panel.",
      "Simmer flags processes that keep running after their original agent exits.",
    ],
    cover: {
      img: simmerPanel,
      name: "Menu bar panel",
      caption:
        "Claude Code is running tests in the terminal. The panel shows how much of the Mac all agents are using, the last hour of activity, and which thread is responsible.",
      alt: "Simmer’s menu bar panel open beside a terminal running Claude Code, with CPU, memory, and GPU levels, an hour of activity, and four threads ranked by usage",
    },
    note: "The screenshots show the current app with a sample workload on a staged desktop. The video shows an earlier panel design.",
    facts: [
      ["Platform", "macOS 26 or later, Apple silicon"],
      ["Interface", "SwiftUI and AppKit"],
      ["History", "Last 60 minutes, held in memory"],
      ["Sampling", "Every 2 seconds while open, every 10 seconds while closed"],
    ],
    download: {
      app: "Simmer",
      details: "Needs a Mac with Apple silicon (M1 or later) and macOS 26 or later.",
      note: "Free. Move Simmer to Applications so it can update itself. Open it from the menu bar.",
      updates: "By default, Simmer checks for a new version once a day and installs it when you quit. To get it sooner, open Simmer’s settings and click Check for updates.",
    },
    links: [
      { label: "Download for Mac", href: "/download/simmer" },
      { label: "Read more on GitHub", href: "https://github.com/musicbydame/simmer" },
    ],
    sections: [
      {
        title: "Tracking down a slowdown",
        body: "Expanding a thread separates the agent from the processes it started. In this example, the agent itself uses just 2% of the CPU. Eight test workers account for 38%. Stopping those tests leaves the chat and video encoder running.",
        shots: [
          {
            img: simmerThread,
            name: "Thread details",
            alt: "An expanded reel-editor thread separates eight Vitest workers, Claude, and FFmpeg, with a stop button for each",
            caption: "One thread is using 41% of the CPU. Expanding it shows that almost all of that is eight Vitest workers.",
          },
        ],
      },
      {
        title: "Keeping agents under control",
        body: "When a thread’s background work has used a quarter of the Mac for ten minutes, Simmer offers to slow it down. It also shows which threads are waiting for an answer and what’s still running after a thread closes.",
        shots: [
          {
            img: simmerSlowDown,
            name: "Slow down",
            alt: "Simmer’s light panel suggesting to slow down reel-editor, which has used 38% of the CPU for 14 minutes",
            caption: "Tests have used 38% of the CPU for 14 minutes. Slowing them down leaves the agent at full speed.",
          },
          {
            img: simmerServers,
            name: "Waiting threads and local servers",
            alt: "Claude Code asking for permission in a terminal beside Simmer’s panel, which marks that thread Needs you and lists leftover processes and local servers",
            caption: "Claude is waiting for permission, so its thread says “Needs you” and the menu bar icon gets a dot. Leftover processes and local servers are listed below with their ports.",
          },
        ],
      },
    ],
  },
  {
    slug: "dame-terminal",
    mark: dameTerminalMark,
    preview: dameTerminalPreview,
    title: "Dame Terminal",
    group: "Operations and IT",
    year: "2026",
    role: "Native Swift 6 artist operations dashboard & MCP server",
    stack: "Swift 6, SwiftUI, Node MCP, Metricool, Songstats",
    spotlight: "My private dashboard pulls booking emails, show dates, and streaming numbers together so I can plan the day from the menu bar.",
    summary:
      "A private native macOS command center and menu bar app that consolidates Instagram/TikTok analytics, Songstats streaming data, Gmail booking extraction, finances, and a local Node MCP server into one daily snapshot.",
    intro:
      "Managing an active music project normally means checking Metricool, Songstats, Gmail, Google Sheets, calendars, and task lists across half a dozen browser tabs. Dame Terminal pulls every data source into one fast native macOS app built with Swift 6 and SwiftUI, opening directly to today's highest-priority focus, KPIs, and actionable tasks—backed by a local Node MCP server so AI tools can inspect and update the same state.",
    highlights: [
      "Daily resilient snapshot pipeline syncs Metricool, Songstats, Google Sheets, and Gmail into one local store; if an API flakes, the last verified snapshot stays live without blank states.",
      "Dedicated Instagram and Reel Intel analytics compare daily reach on reel-posting days versus non-reel days, track 2027 follower/reel pace targets, and surface peak audience hours.",
      "Automated Gmail booking parser extracts show inquiries into an approval inbox; confirming a show propagates dates, fees, and statuses straight to the schedule, calendar, and finance sheet.",
      "Built-in Node MCP server and quick command bar let AI assistants read streaming stats, review inbox bookings, and manage weekly studio tasks directly.",
    ],
    cover: {
      img: dtHome,
      name: "Home",
      caption:
        "Today’s focus, key music and social numbers, the weekly checklist, and the to-do list on one screen. Private figures are blurred.",
      alt: "Dame Terminal home dashboard showing Today's Focus, four key music/social metrics, weekly checklist, and live to-do list",
    },
    note: "Private revenue, tasks, and booking figures are blurred because this dashboard runs on live personal data.",
    facts: [
      ["Audience", "Private internal tool (not distributed publicly)"],
      ["Platform", "macOS 15+ native app + menu bar summary"],
      ["Integrations", "Metricool, Songstats, Google Sheets, Gmail"],
      ["Architecture", "Swift 6 & SwiftUI client, local Node MCP server"],
    ],
    links: [],
    sections: [
      {
        title: "One resilient daily snapshot",
        body: "Every view reads from a single synced local snapshot rebuilt on schedule or on demand. Social reach, reel cadence, listener growth, and track rankings stay instant and offline-capable.",
        shots: [
          {
            img: dtInstagram,
            name: "Instagram & Reel Intel",
            caption:
              "Tracks 2027 growth goals, daily reach curves, reel-day vs. rest-day lift comparisons, and peak audience posting windows pulled from Metricool.",
            alt: "Instagram analytics dashboard comparing daily reach, reel cadence goals, and reel-day lift",
          },
          {
            img: dtReleases,
            name: "Releases & streaming",
            caption:
              "Aggregates cross-platform listeners, cumulative streams, and top-performing catalog tracks via Songstats.",
            alt: "Releases screen showing listener trends and ranked track performance",
          },
        ],
      },
      {
        title: "Inbox-to-calendar booking pipeline",
        body: "Incoming booking threads are detected in Gmail and staged for one-click approval. Confirmed dates automatically update the live show ledger, calendar, and money tracker—and are queryable through the local MCP server.",
        shots: [
          {
            img: dtShows,
            name: "Shows & booking ledger",
            caption: "Confirmed and played dates tracked end-to-end with venue, status, and fee sync.",
            alt: "Shows and booking ledger listing played dates and statuses",
          },
        ],
      },
    ],
  },
  {
    slug: "dame",
    mark: dameMark,
    preview: damePreview,
    title: "DAME",
    group: "Audio and music",
    year: "2024–present",
    role: "House producer and DJ project",
    stack: "Next.js, Tailwind CSS, Motion, Ableton",
    spotlight: "Chicago club sets at Cermak Hall, Concord Music Hall, PRYSM, Sound-Bar, and Spybar, plus musicbydame.com for releases, bookings, and software.",
    summary:
      "House producer and DJ project based in Chicago—stripped-back, bassline-driven tech house released on Glitchd Records, Divided Souls, and Decypher Digital, live club sets across Chicago, and the custom Next.js platform at musicbydame.com.",
    intro:
      "I produce and DJ dark, stripped-back tech house built for club sound systems under the name DAME. Since 2025 I have released over ten label records and free downloads, played across Chicago's top rooms (Cermak Hall, Concord Music Hall, PRYSM, Sound-Bar, and Spybar), and designed and engineered musicbydame.com from scratch as a unified home for releases, show bookings, mixing/mastering services, 1-on-1 Ableton lessons, and my audio software.",
    highlights: [
      "10+ releases since 2025 across Glitchd Records, Divided Souls, and Decypher Digital, including Feel The Static EP, Spine, Concentrate (with L3XX), and Rebirth EP.",
      "Live club and warehouse sets across Chicago—ordered by room capacity: Cermak Hall, Concord Music Hall, PRYSM, Sound-Bar, and Spybar—supporting Layton Giordani, OMNOM, HNTR, Westend, and Devault.",
      "Custom Next.js + Tailwind + Motion artist platform at musicbydame.com uniting discography, show archives, studio mixing/mastering intake, Ableton coaching, and plug-in distribution.",
      "Visual identity built around dark club acoustics, high-contrast condensed display typography, and live warehouse footage masked directly inside the DAME wordmark.",
    ],
    cover: {
      img: clubCrowd,
      focus: "center",
      name: "Club set",
      caption:
        "Behind the decks at a packed Chicago club.",
      alt: "Dame behind the DJ decks with arm raised in a packed Chicago club lit in purple",
    },
    facts: [
      ["Venues played", "Cermak Hall, Concord Music Hall, PRYSM, Sound-Bar, Spybar"],
      ["Direct support", "Layton Giordani, OMNOM, HNTR, Devault"],
      ["Labels", "Glitchd Records, Divided Souls, Decypher Digital"],
      ["Web platform", "Next.js, Tailwind CSS, Motion"],
    ],
    links: [
      { label: "musicbydame.com", href: "https://www.musicbydame.com" },
      { label: "Spotify", href: "https://open.spotify.com/artist/2GJVeHMOqNr5jSYCIqSAXb" },
      { label: "SoundCloud", href: "https://soundcloud.com/musicbydame" },
      { label: "Instagram", href: "https://www.instagram.com/musicbydame" },
    ],
    sections: [
      {
        title: "Live in Chicago",
        body: "Opening, direct support, and closing sets across Chicago's warehouse and club circuit—from Cermak Hall and Concord Music Hall to PRYSM, Sound-Bar, and Spybar.",
        shots: [
          {
            img: spybar,
            focus: "center",
            name: "Spybar",
            caption: "Behind the booth at Spybar in River North.",
            alt: "Dame with both arms raised behind the CDJs at Spybar",
          },
          {
            img: stageBlue,
            focus: "center",
            name: "Warehouse floor",
            caption: "Facing a packed Chicago warehouse room bathed in blue stage lighting.",
            alt: "Dame behind the DJ booth facing a full warehouse crowd under electric blue light",
          },
        ],
      },
      {
        title: "Selected discography",
        body: "Ten-plus releases since 2025 focused on heavy sub-bass weight, tight percussive grooves, and club-tested dynamics.",
        shots: [
          { img: feelTheStatic, focus: "center", name: "Feel The Static", caption: "EP on Glitchd Records (2026).", alt: "Feel The Static EP artwork" },
          { img: spine, focus: "center", name: "Spine", caption: "Single on Decypher Digital (2026).", alt: "Spine single artwork" },
          { img: concentrate, focus: "50% 60%", name: "Concentrate", caption: "Single with L3XX on Divided Souls (2026).", alt: "Concentrate single artwork" },
          { img: rebirth, focus: "50% 37%", name: "Rebirth", caption: "EP on Glitchd Records (2025).", alt: "Rebirth EP artwork" },
        ],
      },
      {
        title: "The web platform",
        body: "Designed and engineered as one codebase covering discography, live shows, mixing and mastering bookings, Ableton lessons, and audio software releases.",
        shots: [
          {
            img: siteHome,
            name: "Home stage",
            caption: "The DAME wordmark acts as an animated window onto live blue-lit club footage.",
            alt: "musicbydame.com home page with club footage masked inside the DAME wordmark",
          },
          {
            img: siteMusic,
            name: "Discography",
            caption: "Full release catalog highlighting the newest record up front with direct streaming links.",
            alt: "Discography view on musicbydame.com featuring Flower In A Hurricane",
          },
          {
            img: siteProducts,
            name: "Software showcase",
            caption: "Live interactive product presentation for the Chained Up Audio plug-in suite.",
            alt: "Products page on musicbydame.com showcasing Velvet and companion audio plug-ins",
          },
        ],
      },
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.video || project.slug === "dame");
