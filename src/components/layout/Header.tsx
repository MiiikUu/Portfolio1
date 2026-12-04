import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Keyboard } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { CommandPalette } from "@/components/CommandPalette";

const navItems = [
  { href: "/", label: "home", flag: "--home" },
  { href: "/work", label: "work", flag: "--work" },
  { href: "/about", label: "about", flag: "--about" },
  { href: "/contact", label: "contact", flag: "--contact" },
];

export function Header() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <CommandPalette />
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="font-mono text-sm font-medium text-primary hover:opacity-80 transition-opacity"
          >
            {"$ gian"}
          </Link>

          {/* Desktop Navigation - CLI flags */}
          <nav className="hidden md:flex items-center gap-4" aria-label="Main navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "font-mono text-xs transition-colors hover:text-primary link-underline px-2 py-1 rounded-sm",
                  location.pathname === item.href
                    ? "text-primary bg-primary/5"
                    : "text-muted-foreground hover:bg-secondary"
                )}
                aria-current={location.pathname === item.href ? "page" : undefined}
              >
                <span className="text-primary mr-1">{item.flag}</span>
                {item.label}
              </Link>
            ))}
            {/* Ctrl+K hint */}
            <div className="flex items-center gap-1 px-2 py-1 text-[10px] text-muted-foreground/50 border border-border rounded-sm font-mono ml-2">
              <Keyboard className="h-3 w-3" />
              <kbd>Ctrl</kbd>+<kbd>K</kbd>
            </div>
          </nav>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-foreground">
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-background border-border">
              <div className="flex flex-col gap-4 mt-8">
                <div className="font-mono text-xs text-primary mb-2">
                  {"// Navigation"}
                </div>
                {navItems.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      to={item.href}
                      className={cn(
                        "font-mono text-base transition-colors hover:text-primary py-3 flex items-center gap-3",
                        location.pathname === item.href
                          ? "text-primary bg-primary/5"
                          : "text-muted-foreground"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="text-primary">{item.flag}</span>
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
                <div className="border-t border-border pt-4 mt-2">
                  <div className="font-mono text-xs text-primary mb-2">
                    {"// External"}
                  </div>
                  <a
                    href="https://github.com/MiiikUu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-base text-muted-foreground hover:text-primary transition-colors py-2 flex items-center gap-3"
                  >
                    <span className="text-primary">→</span>
                    GitHub
                  </a>
                  <a
                    href="mailto:aspaciopaul438@gmail.com"
                    className="font-mono text-base text-muted-foreground hover:text-primary transition-colors py-2 flex items-center gap-3"
                  >
                    <span className="text-primary">→</span>
                    Email
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </>
  );
}