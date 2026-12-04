import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { Terminal } from "@/components/Terminal";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section — Interactive Terminal & Profile */}
      <section className="relative min-h-[80vh] flex items-center justify-center">
        <div className="container py-16">
          <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12">
            {/* Profile Avatar Card */}
            <div className="w-full max-w-xs flex-shrink-0">
              <div className="terminal-window overflow-hidden border-primary/20 shadow-2xl">
                <div className="terminal-titlebar py-1.5 px-3 flex justify-between items-center bg-secondary/30">
                  <div className="flex gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-border" />
                    <span className="w-2 h-2 rounded-full bg-border" />
                    <span className="w-2 h-2 rounded-full bg-border" />
                  </div>
                  <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">id_card.jpg</span>
                </div>
                <div className="bg-background/50 p-1">
                  <img
                    src="/avatar.jpg"
                    alt="Gian Paul Aspacio"
                    className="w-full grayscale contrast-[1.1] brightness-90 sepia-[0.1] hover:grayscale-0 transition-all duration-700 ease-in-out rounded-sm"
                  />
                </div>
                <div className="p-3 bg-secondary/20 border-t border-border font-mono text-xs text-muted-foreground text-center">
                  <span className="text-primary">$</span> status: online &amp; building
                </div>
              </div>
            </div>

            {/* Interactive Terminal */}
            <div className="w-full flex-1 max-w-2xl">
              <Terminal />
            </div>
          </div>
        </div>
      </section>

      {/* Identity + CTA */}
      <section className="py-16 border-t border-border">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-base text-muted-foreground leading-relaxed mb-8">
              Gian Paul Aspacio — 3rd Year BSIT, Philippine Christian University Dasmariñas.
              Backend-leaning software engineer.
            </p>
            <a
              href="/work"
              className="inline-flex items-center font-mono text-sm text-muted-foreground hover:text-primary transition-colors link-underline"
            >
              <span className="text-primary mr-2">$</span>
              open work
            </a>
          </div>
        </div>
      </section>

      {/* Recent Signals — Competition highlights */}
      <section className="py-16">
        <div className="container">
          <CodeDivider label="Recent Signals" />
          <div className="space-y-3 max-w-2xl mx-auto mt-8">
            <div className="font-mono text-sm text-muted-foreground flex items-baseline gap-3 p-3 bg-card border border-border rounded-sm">
              <span className="text-primary">[2026]</span>
              <span>DICT Startup Challenge — Regional Finalist</span>
            </div>
            <div className="font-mono text-sm text-muted-foreground flex items-baseline gap-3 p-3 bg-card border border-border rounded-sm">
              <span className="text-primary">[2025]</span>
              <span>AWS Innovations Cup — Participant</span>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}