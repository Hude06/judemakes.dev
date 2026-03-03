import Link from "next/link";

import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 md:px-8">
        <Link href="/" className="font-display text-lg font-semibold tracking-tight">
          Jude Makes
        </Link>
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" className="hidden sm:inline-flex">
            <a href="#projects">Projects</a>
          </Button>
          <Button asChild>
            <a href="mailto:jude@judemakes.com">Say Hi</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
