import { useEffect, useState } from "react";
import { Github, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [uptime, setUptime] = useState("00:00:00");

  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const hours = String(Math.floor(elapsed / 3600000)).padStart(2, "0");
      const minutes = String(Math.floor((elapsed % 3600000) / 60000)).padStart(2, "0");
      const seconds = String(Math.floor((elapsed % 60000) / 1000)).padStart(2, "0");
      setUptime(`${hours}:${minutes}:${seconds}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="border-t border-border bg-background">
      <div className="container py-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          {/* Copyright */}
          <p className="font-mono text-sm text-muted-foreground">
            <span className="text-primary">//</span> © {currentYear} Gian Paul Aspacio
          </p>

          {/* Uptime */}
          <div className="font-mono text-xs text-muted-foreground/60 flex items-center gap-2">
            <span className="text-primary">uptime:</span>
            <span className="font-mono text-primary">{uptime}</span>
          </div>

          {/* External Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/MiiikUu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="mailto:aspaciopaul438@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}