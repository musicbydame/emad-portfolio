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
import pickupRecord from "@media/syncopate/pickup-record.webp";
import pickupSend from "@media/syncopate/pickup-send.webp";
import syncDark from "@media/syncopate/sync-dark.webp";
import syncLight from "@media/syncopate/sync-light.webp";
import fxLanes from "@media/syncopate/timeline-fx-lanes.webp";

type Shot = { img: StaticImageData; alt: string; name?: string; caption?: string };

export const groups = ["Audio and music", "Operations and IT"] as const;

export type Project = {
  slug: string;
  title: string;
  group: (typeof groups)[number];
  /** One sentence for the wall label and the page description. */
  summary: string;
  intro: string;
  cover: Shot;
  /** Shown under the cover when a screenshot needs explaining. */
  note?: string;
  facts: [term: string, detail: string][];
  /** The first is the button. */
  links: { label: string; href: string }[];
  sections: { title: string; body: string; shots: Shot[] }[];
};

export const projects: Project[] = [
  {
    slug: "chained-up-audio",
    title: "Chained Up Audio",
    group: "Audio and music",
    summary: "Seven AU and VST3 plug-ins for bass-heavy electronic music, and the Mac app that installs them.",
    intro:
      "Seven plug-ins for bass-heavy electronic music on macOS. Five are for mixing, two are for writing, and one Mac app installs and updates them all.",
    cover: { img: hub, alt: "Audio Hub with Velvet selected: its description and formats on the left, a large preview on the right, and cards for the other plug-ins below" },
    facts: [
      ["Formats", "AU and VST3"],
      ["Runs on", "macOS. The Hub needs Apple silicon."],
      ["Price", "Free. Request a code in the Hub and I’ll email it back."],
      ["Built with", "C++17 and JUCE, with a Tauri and React Hub"],
    ],
    links: [
      { label: "Download the Hub", href: "https://github.com/musicbydame/chained-up-audio-plugins/releases/latest" },
      { label: "Source on GitHub", href: "https://github.com/musicbydame/chained-up-audio-plugins" },
    ],
    sections: [
      {
        title: "For the mix",
        body: "The low end is where club tracks fall apart, so four of these work on resonance, ducking, phase and attack. The fifth builds a swell into the hit. Each one draws what it is doing to the sound while it does it.",
        shots: [
          { img: velvet, name: "Velvet", caption: "Turns down harsh resonances as they appear, inside the range you choose.", alt: "Velvet spectrum with blue notches at the resonant peaks" },
          { img: recoil, name: "Recoil", caption: "Ducks the bass under the kick and lines up their phase when the two cancel.", alt: "Recoil ducking curve over the kick and bass waveforms, with the phase bar below" },
          { img: weld, name: "Weld", caption: "Compresses sub and mid bass as one, with a meter for how well they move together.", alt: "Weld showing sub and top bass waveforms, a crossover graph and a cohesion reading of 93%" },
          { img: bite, name: "Bite", caption: "Softens or boosts attacks in the part of the spectrum you pick.", alt: "Bite frequency graph with the attack reduction curve and a strip of recent transients" },
          { img: inhale, name: "Inhale", caption: "Builds a reverse reverb swell that lands on a hit.", alt: "Inhale showing a swell growing into a hit, with its spectrum below" },
        ],
      },
      {
        title: "For writing",
        body: "Two for earlier in the process, when a vocal won’t sit at your tempo or you can’t find the right sound.",
        shots: [
          { img: cadence, name: "Cadence", caption: "Fits a vocal to the project tempo. Move the warp markers, then drag out the WAV.", alt: "Cadence with a vocal waveform warped from 120 to 128 BPM" },
          { img: stash, name: "Stash", caption: "Browses Splice, iCloud Drive and local samples in one place, auditioned in time.", alt: "Stash sample browser filtered by author, pack and type, with a waveform preview" },
        ],
      },
    ],
  },
  {
    slug: "syncopate",
    title: "Syncopate",
    group: "Audio and music",
    summary: "A Mac reel editor for producers and DJs that swaps phone audio for the real track, already in sync.",
    intro:
      "Phone clips from the studio or the booth look fine and sound terrible. Syncopate finds where the clip sits in your track, swaps in the clean audio, and exports a vertical reel.",
    cover: { img: syncLight, alt: "Syncopate in light mode: clip queue on the left, a vertical preview with captions in the middle, audio sync controls on the right, and a timeline below" },
    facts: [
      ["What it is", "A Mac app plus a recorder plug-in for your DAW"],
      ["Runs on", "macOS 15 or later, Apple silicon"],
      ["Price", "Free"],
      ["Built with", "Swift 6, SwiftUI, AVFoundation, Whisper"],
    ],
    links: [
      { label: "Download for Mac", href: "https://github.com/musicbydame/syncopate/releases/latest" },
      { label: "Read more on GitHub", href: "https://github.com/musicbydame/syncopate" },
    ],
    sections: [
      {
        title: "Cut to the beat",
        body: "It detects the tempo and the drop, then snaps trims and effects to the grid. There are 14 effects on stacked lanes and 12 caption styles, transcribed on your Mac.",
        shots: [
          { img: fxLanes, alt: "Timeline with video, synced audio, captions and three lanes of effects" },
        ],
      },
      {
        title: "Pickup, the recorder",
        body: "Pickup is a plug-in that sits last on the master, as a VST3 for Ableton Live or an Audio Unit for Logic Pro. It captures the screen, master audio, camera and mic together, so there is nothing to line up afterwards.",
        shots: [
          { img: pickupRecord, name: "Record", caption: "Screen, camera, mic and master levels in one window.", alt: "Pickup recording Ableton Live with a camera inset, microphone settings and master levels" },
          { img: pickupSend, name: "Send", caption: "A finished vertical take goes straight to the editor.", alt: "A finished vertical take in Pickup with the camera above the session and a Send to Syncopate button" },
        ],
      },
      {
        title: "Works in the dark",
        body: "Shortcuts follow Premiere, including J, K and L. When a reel needs more than the app does, it exports FCPXML for Final Cut Pro, Resolve or Premiere.",
        shots: [{ img: syncDark, alt: "The same Syncopate window in dark mode" }],
      },
    ],
  },
  {
    slug: "phrasewax",
    title: "Phrasewax",
    group: "Audio and music",
    summary: "A Mac app for digging samples from YouTube: find a record, loop eight bars, drag the WAV into your DAW.",
    intro:
      "Phrasewax shuffles through obscure disco, soul, funk and early house records on YouTube, tells you the BPM and key, and lets you drag the loop you like straight onto a track.",
    cover: { img: dig, alt: "Phrasewax showing a 1976 disco record with its BPM, key and waveform, filters on the left and more records up next" },
    note: "The records in these screenshots are made up, so no other artist’s artwork appears here.",
    facts: [
      ["Runs on", "macOS, Apple silicon"],
      ["Price", "Free"],
      ["Status", "In testing. The public download isn’t out yet."],
      ["Built with", "Rust and Tauri 2, Python and librosa, SQLite"],
    ],
    links: [{ label: "See it on musicbydame.com", href: "https://www.musicbydame.com/products" }],
    sections: [
      {
        title: "Dig, loop, drag",
        body: "Filter by style, decade, tempo and key. The BPM and key are measured on your Mac. Loops snap to the beat, and Play at runs every record at your project’s tempo, the way a turntable would.",
        shots: [
          { img: loop, name: "Loop", caption: "Select eight bars, trim the ends and drag the WAV out.", alt: "An eight-bar loop selected on the waveform in Phrasewax" },
          { img: wax, name: "My wax", caption: "Every saved cut keeps its BPM, key, source link and a clearance note.", alt: "Saved clips in Phrasewax, each with its BPM, key and a clearance note" },
        ],
      },
    ],
  },
  {
    slug: "music-by-dame",
    title: "Music by Dame",
    group: "Audio and music",
    summary: "My electronic music project: dark, stripped-back club records, DJ sets around Chicago, and the site that holds it all.",
    intro:
      "I produce and DJ as Dame. The records are bassline-driven tech house, stripped back and built for club systems. I also designed and built the site they live on.",
    cover: { img: clubCrowd, alt: "Dame behind the decks with an arm raised, seen from above, in a packed club under purple light" },
    facts: [
      ["Labels", "Glitchd Records, Divided Souls, Decypher Digital"],
      ["Direct support for", "Layton Giordani, HNTR and Devault"],
      ["Rooms", "Cermak Hall, PRYSM, Spybar, Sound-Bar, Concord Music Hall"],
      ["Site built with", "Next.js, Tailwind CSS and Motion"],
    ],
    links: [
      { label: "Visit musicbydame.com", href: "https://www.musicbydame.com" },
      { label: "Listen on Spotify", href: "https://open.spotify.com/artist/2GJVeHMOqNr5jSYCIqSAXb" },
      { label: "SoundCloud", href: "https://soundcloud.com/musicbydame" },
    ],
    sections: [
      {
        title: "On stage",
        body: "Opening, support and closing sets in Chicago’s clubs, from a sold-out Serum night at PRYSM to closing Sound-Bar with Westend.",
        shots: [
          { img: spybar, alt: "Dame with both arms up behind the decks at Spybar" },
          { img: stageBlue, alt: "Dame facing a full warehouse crowd from behind the DJ booth, in blue light" },
        ],
      },
      {
        title: "Records",
        body: "Over ten releases since 2025, split between label records and free downloads.",
        shots: [
          { img: feelTheStatic, name: "Feel The Static", caption: "EP, Glitchd Records, 2026", alt: "Feel The Static cover art" },
          { img: spine, name: "Spine", caption: "Single, Decypher Digital, 2026", alt: "Spine cover art" },
          { img: concentrate, name: "Concentrate", caption: "Single with L3XX, Divided Souls, 2026", alt: "Concentrate cover art" },
          { img: rebirth, name: "Rebirth", caption: "EP, Glitchd Records, 2025", alt: "Rebirth cover art" },
        ],
      },
      {
        title: "The site",
        body: "Music, shows, mixing services, lessons and the software all run from one codebase. The logo on the home page is a window onto club footage.",
        shots: [
          { img: siteHome, alt: "musicbydame.com home page: the DAME logo filled with blue club footage on a near-black background" },
          { img: siteMusic, name: "Discography", caption: "Every release, with the newest one up front.", alt: "The discography page with the cover of Flower In A Hurricane" },
          { img: siteProducts, name: "Products", caption: "The plug-ins, shown running.", alt: "The products page with the Velvet plug-in centred between two others" },
        ],
      },
    ],
  },
  {
    slug: "dame-terminal",
    title: "Dame Terminal",
    group: "Operations and IT",
    summary: "A macOS app that runs the business side of a music project: Instagram, streaming, shows, releases and money.",
    intro:
      "Running a music project means checking a dozen dashboards. Dame Terminal pulls them into one native Mac app and opens on the next thing that needs doing.",
    cover: { img: dtHome, alt: "Dame Terminal home screen with today’s focus, four headline numbers, a weekly checklist and a to-do list" },
    note: "Figures, tasks and bookings are blurred, since the app runs on private data.",
    facts: [
      ["Who it’s for", "Me. It’s a private tool, so there’s no download."],
      ["Runs on", "macOS 15 or later, with a menu bar summary"],
      ["Data from", "Metricool, Songstats, Google Sheets and Gmail"],
      ["Built with", "Swift 6 and SwiftUI, with a Node MCP server"],
    ],
    links: [],
    sections: [
      {
        title: "One place to look",
        body: "A daily sync rebuilds a single local snapshot, and every screen reads from it. If a source fails, the last good numbers stay on screen.",
        shots: [
          { img: dtInstagram, name: "Instagram", caption: "Daily reach, and whether days with a reel do better than days without.", alt: "Instagram screen with a daily reach chart and a comparison of days with and without a reel" },
          { img: dtReleases, name: "Releases", caption: "Streams, listeners and top tracks across platforms.", alt: "Releases and streaming screen with a listeners chart and a ranked list of tracks" },
        ],
      },
      {
        title: "From inbox to calendar",
        body: "Booking emails are picked out of Gmail and wait for a yes or no. Confirmed shows move on to the schedule, the finance sheet and the calendar. An MCP server lets an AI assistant read and edit the same data.",
        shots: [{ img: dtShows, alt: "Shows and booking screen listing played dates with their status" }],
      },
    ],
  },
  {
    slug: "kenning",
    title: "Kenning",
    group: "Operations and IT",
    summary: "An offline-first desktop app for IT certification exams, created with Bo Hubbard.",
    intro:
      "Certification exams ask you to do the job: write the firewall rule, read the log, put the response in order. Kenning drills those formats for Security+, A+ and Network+, with no account and no connection needed.",
    cover: { img: practice, alt: "Kenning’s Practice screen on a Security+ firewall question, with two allow rules filled in and the question queue on the right" },
    facts: [
      ["Made with", "Bo Hubbard. We came up with it together. I worked on the A+ course and the AI rewrites of missed questions."],
      ["Runs on", "macOS and Windows"],
      ["Price", "Free and open source"],
      ["Built with", "Tauri 2, React 19, TypeScript and SQLite"],
    ],
    links: [
      { label: "Download Kenning", href: "https://github.com/bubb4rd/kenning/releases/latest" },
      { label: "Source on GitHub", href: "https://github.com/bubb4rd/kenning" },
    ],
    sections: [
      {
        title: "Know where you stand",
        body: "Kenning estimates your exam score, shows which domain is costing you the most points, and queues what to study next.",
        shots: [
          { img: today, name: "Today", caption: "The next thing to study, and your estimated score against the pass mark.", alt: "Today screen with 70 due cards, an estimated score of 604 and two weeks of answers" },
          { img: mastery, name: "Mastery", caption: "Each exam domain against its target, with the weakest marked to fix first.", alt: "Mastery screen with a readiness gauge and progress bars for five exam domains" },
        ],
      },
      {
        title: "Study, then prove it",
        body: "Every answer choice explains why it is right or wrong. Miss a hands-on question and it returns as a fresh variant, with new subnets or shuffled choices.",
        shots: [
          { img: learn, name: "Learn", caption: "Every objective, one lesson at a time.", alt: "Learn screen with objectives and mastery bars beside a lesson on securing computing resources" },
          { img: review, name: "Review", caption: "Spaced repetition for the cards that are due.", alt: "Review screen with a multiple-choice question about a payment API" },
          { img: exam, name: "Exam", caption: "A full timed simulation, scored against the pass line.", alt: "Exam simulation setup with a past result of 620" },
        ],
      },
    ],
  },
];
