export type Project = {
  slug: string;
  name: string;
  altName?: string;
  tagline: string;
  description: string;
  tech: string[];
  href: string;
  ctaLabel: string;
};

export const projects: Project[] = [
  {
    slug: "dumpster",
    name: "Dumpster",
    altName: "Live site branded as OpenSocial",
    tagline: "A social network focused on real posts and real people",
    description:
      "Dumpster is a social media platform built for chronological feeds, privacy, and direct connection. No recommendation loops, just your people and your posts.",
    tech: ["Social", "Web App", "Community"],
    href: "https://thetinydatacenter.com/",
    ctaLabel: "Visit Dumpster",
  },
  {
    slug: "duck-commit",
    name: "Duck Commit",
    tagline: "A CLI tool for writing commits with your voice",
    description:
      "Duck Commit speeds up your git workflow by turning spoken intent into polished commit messages, so you can stay in flow while shipping code.",
    tech: ["CLI", "Git", "Developer Tooling"],
    href: "https://duckcommit.com/",
    ctaLabel: "Try Duck Commit",
  },
  {
    slug: "vorn-voice",
    name: "Vorn Voice",
    tagline: "Local-first speech-to-text powered by Whisper",
    description:
      "Vorn Voice captures speech and transcribes it in real time using Whisper, with processing kept fully local for privacy and low latency.",
    tech: ["Speech to Text", "Whisper", "Local First"],
    href: "https://vorn.judemakes.dev/",
    ctaLabel: "Open Vorn Voice",
  },
  {
    slug: "rep-board",
    name: "Rep Board",
    tagline: "A competitive training app with live-style leaderboards",
    description:
      "Rep Board brings a Strava-like energy to reps. Log your work, compete with others, and climb the board through consistent output.",
    tech: ["Fitness", "Leaderboard", "Competition"],
    href: "https://repboard.judemakes.dev/",
    ctaLabel: "Open Rep Board",
  },
];
