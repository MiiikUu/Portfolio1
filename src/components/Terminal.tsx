import { useState, useRef, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";

interface Command {
  name: string;
  description: string;
  handler: () => void | string;
}

export function Terminal() {
  const navigate = useNavigate();
  const [output, setOutput] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [booted, setBooted] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  const commands: Command[] = [
    {
      name: "help",
      description: "Show available commands",
      handler: () => {
        return `Available commands:
  whoami      Show identity
  education   Show education
  skills      Show technical stack
  projects    List projects
  contact     Show contact info
  open <page> Navigate to page (work, about, contact)
  clear       Clear terminal
  help        Show this help`;
      },
    },
    {
      name: "whoami",
      description: "Show identity",
      handler: () => {
        return `Gian Paul Aspacio
3rd Year BSIT — PCU Dasmariñas
Backend-leaning software engineer`;
      },
    },
    {
      name: "education",
      description: "Show education",
      handler: () => {
        return `Philippine Christian University Dasmariñas
Bachelor of Science in Information Technology
Expected graduation: 2028`;
      },
    },
    {
      name: "skills",
      description: "Show technical stack",
      handler: () => {
        return `Languages:    Python, Java, PHP, JavaScript/TypeScript
Frameworks:   Django, Laravel, React
Data:         PostgreSQL, MongoDB
Infra/DevOps: AWS, Docker, Kubernetes
Tooling:      Git, GitHub Actions`;
      },
    },
    {
      name: "projects",
      description: "List projects",
      handler: () => {
        return `Reserba       Barangay hall reservation system (Laravel API + React)
Ecogai        Pollution monitoring mobile app (React Native + Django)`;
      },
    },
    {
      name: "contact",
      description: "Show contact info",
      handler: () => {
        return `GitHub: https://github.com/MiiikUu
Email:  aspaciopaul438@gmail.com`;
      },
    },
    {
      name: "clear",
      description: "Clear terminal",
      handler: () => {
        setOutput([]);
        return "";
      },
    },
  ];

  const commandMap = new Map(commands.map((c) => [c.name, c]));

  const bootSequence = [
    "",
    "Initializing portfolio...",
    "Loading identity...",
    "Mounting skills...",
    "Establishing connection...",
    "Ready.",
    "",
    "Type 'help' for available commands.",
  ];

  useEffect(() => {
    if (!booted) {
      let i = 0;
      const interval = setInterval(() => {
        if (i < bootSequence.length) {
          setOutput((prev) => [...prev, bootSequence[i]]);
          i++;
        } else {
          setBooted(true);
          clearInterval(interval);
        }
      }, 120);
      return () => clearInterval(interval);
    }
  }, [booted]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [output]);

  const executeCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    setOutput((prev) => [...prev, `$ ${trimmed}`]);

    const parts = trimmed.split(/\s+/);
    const commandName = parts[0];
    const args = parts.slice(1);

    if (commandName === "open" && args[0]) {
      const target = args[0].toLowerCase();
      const validTargets = ["work", "about", "contact", "home"];
      if (validTargets.includes(target)) {
        navigate(`/${target === "home" ? "" : target}`);
        setOutput((prev) => [...prev, `Navigating to ${target}...`]);
      } else {
        setOutput((prev) => [...prev, `zsh: no such page: ${target}`]);
      }
      setHistory((prev) => [...prev, trimmed]);
      setHistoryIndex(-1);
      setInput("");
      return;
    }

    const command = commandMap.get(commandName);
    if (command) {
      const result = command.handler();
      if (result) {
        setOutput((prev) => [...prev, result]);
      }
    } else {
      setOutput((prev) => [...prev, `zsh: command not found: ${commandName}`]);
    }

    setHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);
    setInput("");
  }, [navigate]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      executeCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0 && historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const prefix = input.toLowerCase();
      const matches = commands.filter((c) => c.name.startsWith(prefix));
      if (matches.length === 1) {
        setInput(matches[0].name + " ");
      } else if (matches.length > 1) {
        setOutput((prev) => [...prev, matches.map((m) => m.name).join("  ")]);
      }
    }
  };

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  return (
    <div
      ref={terminalRef}
      className="terminal-window max-w-2xl w-full mx-auto"
      onClick={handleFocus}
      role="region"
      aria-label="Interactive terminal"
      tabIndex={0}
    >
      <div className="terminal-titlebar">
        <span className="terminal-dot terminal-dot-close" />
        <span className="terminal-dot terminal-dot-minimize" />
        <span className="terminal-dot terminal-dot-maximize" />
        <span className="font-mono text-xs text-muted-foreground ml-2">gian@portfolio:~$</span>
      </div>
      <div className="p-4 font-mono text-sm h-[380px] overflow-y-auto">
        <div className="space-y-1">
          {output.map((line, i) => (
            <div key={i} className="whitespace-pre-wrap break-all">
              {line}
            </div>
          ))}
          <div className="flex items-baseline gap-2">
            <span className="text-primary">gian@portfolio:~$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent border-none outline-none font-mono text-sm text-foreground caret-primary"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-label="Terminal command input"
            />
            <span className="animate-blink text-primary" aria-hidden="true">█</span>
          </div>
        </div>
      </div>
    </div>
  );
}