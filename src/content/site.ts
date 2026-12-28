export const site = {
  name: "Emad Ahang",
  shortName: "Emad",
  location: "Chicago, IL",
  timezone: "America/Chicago",
  url: "https://emad.musicbydame.com",
  email: "emad9ahang@gmail.com",
  github: "https://github.com/musicbydame",
  music: "https://www.musicbydame.com",
  instagram: "https://www.instagram.com/musicbydame",
  spotify: "https://open.spotify.com/artist/2GJVeHMOqNr5jSYCIqSAXb",
  soundcloud: "https://soundcloud.com/musicbydame",
  linkedin: "https://www.linkedin.com/in/emadahang/",
  description:
    "Emad Ahang is a Chicago software engineer and music producer pursuing a career in IT. He holds CompTIA A+ certification and co-produced Kenning with Bo Hubbard.",
} as const;

export const capabilities = [
  {
    area: "Audio DSP and plug-ins",
    detail:
      "Real-time mixing and writing tools built for club low end: dynamic resonance suppression, phase alignment, transient shaping, and tempo warping.",
    tools: ["C++17", "JUCE", "AU / VST3", "DSP"],
  },
  {
    area: "Native macOS and desktop",
    detail:
      "Fast local-first desktop apps with media timelines, Whisper transcription, sample digging, and private operational dashboards.",
    tools: ["Swift 6", "SwiftUI", "Rust", "Tauri 2", "SQLite"],
  },
  {
    area: "Web and automation",
    detail:
      "Artist platforms, product storefronts, and workflow pipelines connecting calendars, analytics, Gmail, and MCP servers.",
    tools: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "MCP"],
  },
  {
    area: "Music and IT training",
    detail:
      "Tech house production, mixing, mastering, and Chicago club sets as Dame, alongside hands-on IT certification training.",
    tools: ["Ableton Live", "Mixing & Mastering", "CompTIA A+", "Security+", "Network+"],
  },
] as const;
