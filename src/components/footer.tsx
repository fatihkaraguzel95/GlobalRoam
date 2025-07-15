import Link from 'next/link';
import { Logo } from './logo';
import { Twitter, Instagram, Facebook } from 'lucide-react';
import { Button } from './ui/button';

export function Footer() {
  return (
    <footer className="bg-card/50 border-t mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="text-lg font-bold font-headline">Global Roam</span>
          </div>
          <div className="text-center md:text-left text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Global Roam. All rights reserved.</p>
            <p>Your interactive guide to the world.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="icon">
              <a href="#" aria-label="Twitter">
                <Twitter />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon">
              <a href="#" aria-label="Instagram">
                <Instagram />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon">
              <a href="#" aria-label="Facebook">
                <Facebook />
              </a>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
