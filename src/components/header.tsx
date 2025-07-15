import Link from "next/link";
import { Logo } from "./logo";
import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="py-4 bg-card/50 backdrop-blur-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <Logo />
          <span className="text-xl font-bold font-headline text-foreground group-hover:text-primary transition-colors">
            Global Roam
          </span>
        </Link>
        <nav>
          <Button asChild variant="ghost">
            <Link href="/contact">Contact</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
