import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer id="contact" className="mx-auto mt-14 w-full max-w-6xl px-6 pb-10 md:px-8">
      <Separator className="bg-white/10" />
      <div className="mt-6 flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>Built by Jude. More projects dropping soon.</p>
        <a
          href="mailto:jude@judemakes.com"
          className="transition-colors hover:text-foreground"
        >
          jude@judemakes.com
        </a>
      </div>
    </footer>
  );
}
