import { ArrowUpRight, Mic, Terminal, Trophy, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Project } from "@/lib/projects";

const iconBySlug = {
  dumpster: Users,
  "duck-commit": Terminal,
  "vorn-voice": Mic,
  "rep-board": Trophy,
} as const;

export function ProjectCard({ project }: { project: Project }) {
  const Icon = iconBySlug[project.slug as keyof typeof iconBySlug] ?? Users;

  return (
    <Card className="group relative h-full overflow-hidden border-white/10 bg-card/70 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:shadow-xl hover:shadow-primary/10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-linear-to-b from-primary/12 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <CardHeader className="gap-3">
        <div className="flex items-center justify-between gap-4">
          <div className="inline-flex size-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-primary">
            <Icon className="size-5" />
          </div>
          {project.altName ? (
            <Badge variant="outline" className="border-white/20 text-[10px]">
              {project.altName}
            </Badge>
          ) : null}
        </div>
        <CardTitle className="font-display text-2xl tracking-tight">
          {project.name}
        </CardTitle>
        <CardDescription className="text-sm text-foreground/90">
          {project.tagline}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tag) => (
            <Badge key={tag} variant="secondary" className="font-medium">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full justify-between">
          <a href={project.href} target="_blank" rel="noopener noreferrer">
            {project.ctaLabel}
            <ArrowUpRight className="size-4" />
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
