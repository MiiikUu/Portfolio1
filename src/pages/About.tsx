import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { TechTag } from "@/components/ui/TechTag";

export default function About() {
  return (
    <Layout>
      <section className="py-20 w-full">
        <div className="container max-w-5xl">
          {/* Page Header */}
          <div className="max-w-3xl mb-12">
            <div className="font-mono text-sm text-primary mb-4 flex items-center gap-3">
              <span>GET</span>
              <span>/about</span>
              <span>HTTP/1.1</span>
              <span className="text-ok ml-auto">200 OK</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">About</h1>
          </div>

          <div className="space-y-12 w-full">
            {/* whoami */}
            <div>
              <CodeDivider label="whoami" />
              <div className="flex flex-col md:flex-row gap-8 items-start mt-6">
                <div className="flex-1 space-y-4 text-base leading-relaxed">
                  <p className="text-foreground">
                    I'm <span className="text-primary">Gian Paul Aspacio</span>, a 3rd-year BS Information Technology student at
                    <span className="text-primary">Philippine Christian University Dasmariñas</span> (expected graduation 2028).
                  </p>
                  <p className="text-muted-foreground">
                    I'm on a backend engineering trajectory — drawn to the problems that live
                    beneath the interface: data modeling, API design, infrastructure, and the
                    architecture that makes systems reliable at scale.
                  </p>
                  <p className="text-muted-foreground">
                    My approach: understand the constraints first, then build the simplest
                    thing that solves the problem and can evolve. I measure success by whether
                    the system stays running and stays maintainable, not by how clever the code looks.
                  </p>
                </div>
                <div className="w-full md:w-64 flex-shrink-0 order-first md:order-last">
                  <div className="terminal-window overflow-hidden border-primary/20 shadow-2xl">
                    <div className="terminal-titlebar py-1.5 px-3 flex justify-between items-center bg-secondary/30">
                      <div className="flex gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-border" />
                        <span className="w-2 h-2 rounded-full bg-border" />
                        <span className="w-2 h-2 rounded-full bg-border" />
                      </div>
                      <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">visual_id.jpg</span>
                    </div>
                    <div className="bg-background/50 p-1">
                      <img
                        src="/profile.jpg"
                        alt="Gian Paul Aspacio"
                        className="w-full grayscale contrast-[1.1] brightness-90 sepia-[0.1] hover:grayscale-0 transition-all duration-700 ease-in-out rounded-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Education */}
            <div>
              <CodeDivider label="education" />
              <div className="mt-6 space-y-4">
                <div className="bg-card border border-border rounded-lg p-5">
                  <div className="font-medium text-foreground mb-1">Philippine Christian University Dasmariñas</div>
                  <div className="text-primary text-sm mb-2">Bachelor of Science in Information Technology</div>
                  <div className="text-muted-foreground text-sm">3rd Year — Expected graduation: 2028</div>
                  <div className="text-muted-foreground text-sm mt-2">Focus: Software engineering, database systems, web technologies</div>
                </div>
              </div>
            </div>

            {/* Experience — Competitions */}
            <div>
              <CodeDivider label="experience" />
              <div className="mt-6 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-card border border-border rounded-lg">
                  <div>
                    <div className="font-medium text-foreground">DICT Startup Challenge 2026</div>
                    <div className="text-muted-foreground text-sm">Regional Finalist — Alisto</div>
                  </div>
                  <span className="font-mono text-xs px-2 py-1 bg-primary/10 text-primary rounded">2026</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 bg-card border border-border rounded-lg">
                  <div>
                    <div className="font-medium text-foreground">AWS Innovations Cup</div>
                    <div className="text-muted-foreground text-sm">Participant — Cloud architecture & serverless</div>
                  </div>
                  <span className="font-mono text-xs px-2 py-1 bg-primary/10 text-primary rounded">2025</span>
                </div>
              </div>
            </div>

            {/* Trajectory / Philosophy */}
            <div>
              <CodeDivider label="trajectory" />
              <div className="space-y-3 mt-6 font-mono text-sm text-muted-foreground">
                <p><span className="text-primary">//</span> Backend-first: APIs, data, infrastructure over pixels</p>
                <p><span className="text-primary">//</span> Reliability &gt; cleverness — code that runs at 3am without paging</p>
                <p><span className="text-primary">//</span> Document decisions, not just implementation</p>
                <p><span className="text-primary">//</span> Learn the constraints before designing the solution</p>
              </div>
            </div>

            {/* Stack pointer */}
            <div>
              <CodeDivider label="stack" />
              <div className="mt-6 text-sm text-muted-foreground">
                <p>Full stack registry with confidence levels: <a href="/work" className="text-primary hover:underline font-mono">/work → Stack Registry</a></p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}