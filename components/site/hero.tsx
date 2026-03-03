import { Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-6xl px-6 pb-12 pt-16 md:px-8 md:pt-24">
      <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs text-muted-foreground">
        <Sparkles className="size-3.5 text-primary" />
        <span>Three products, one builder</span>
      </div>
      <h1 className="mt-6 max-w-3xl font-display text-4xl leading-tight font-semibold tracking-tight sm:text-5xl md:text-6xl">
        I build internet software that is useful, weird, and fun to use.
      </h1>
      <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
        This is a snapshot of what I have been shipping lately: a social
        platform, a voice-first git helper, and a competitive fitness app.
      </p>
      <div className="mt-8 flex flex-wrap gap-2">
        <Badge variant="secondary">Social Platform</Badge>
        <Badge variant="secondary">Developer Tooling</Badge>
        <Badge variant="secondary">Fitness + Leaderboards</Badge>
      </div>
    </section>
  );
}
