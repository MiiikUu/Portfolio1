import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandItem,
  CommandGroup,
} from "@/components/ui/command";
import { useLocation, useNavigate } from "react-router-dom";
import { Github, Mail, ExternalLink } from "lucide-react";

const pages = [
  { label: "Home", path: "/", description: "Interactive terminal & intro" },
  { label: "Work", path: "/work", description: "Request log & stack registry" },
  { label: "About", path: "/about", description: "Education, trajectory, experience" },
  { label: "Contact", path: "/contact", description: "Direct channels: GitHub + email" },
];

const externalLinks = [
  { label: "GitHub", path: "https://github.com/MiiikUu", description: "Source code & repos", icon: Github, external: true },
  { label: "Email", path: "mailto:aspaciopaul438@gmail.com", description: "Fastest way to reach me", icon: Mail, external: true },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSelect = (path: string, external: boolean) => {
    if (external) {
      window.open(path, "_blank", "noopener,noreferrer");
    } else {
      navigate(path);
    }
    setOpen(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <Command className="w-full max-w-md">
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandGroup heading="Pages">
            {pages.map((page) => (
              <CommandItem
                key={page.path}
                onSelect={() => handleSelect(page.path, false)}
                className={cn(
                  "flex items-center gap-3",
                  location.pathname === page.path && "bg-primary/10"
                )}
              >
                <span className="font-mono text-xs text-primary">→</span>
                <div className="flex-1 text-left">
                  <div className="font-medium">{page.label}</div>
                  <div className="text-xs text-muted-foreground">{page.description}</div>
                </div>
                {location.pathname === page.path && (
                  <span className="font-mono text-xs text-primary">active</span>
                )}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="External">
            {externalLinks.map((link) => (
              <CommandItem
                key={link.path}
                onSelect={() => handleSelect(link.path, true)}
                className="flex items-center gap-3"
              >
                <link.icon className="h-4 w-4 text-muted-foreground" />
                <div className="flex-1 text-left">
                  <div className="font-medium">{link.label}</div>
                  <div className="text-xs text-muted-foreground">{link.description}</div>
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground" />
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}