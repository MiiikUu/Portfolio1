import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { Terminal } from "@/components/Terminal";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section — Interactive Terminal */}
      <section className="relative min-h-[80vh] flex items-center justify-center">
        <div className="container py-20">
          <div className="max-w-2xl">
            <Terminal />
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