import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { TechTag } from "@/components/ui/TechTag";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    slug: "reserba",
    name: "Reserba",
    description: "Barangay hall reservation system: residents book facilities and equipment online; staff manage the queue, walk-ins, handovers, returns and cash collection; admins handle accounts, reports, audit and backups.",
    stack: ["Laravel", "React", "MySQL"],
    repo: "https://github.com/MiiikUu/Reservation-Management-System",
  },
  {
    slug: "ecogai",
    name: "Ecogai",
    description: "Full-stack mobile application for monitoring pollution levels, AI-powered health recommendations, and navigation away from polluted zones.",
    stack: ["React Native", "Django", "PostgreSQL"],
    repo: "https://github.com/MiiikUu/Ecogai-Project",
  },
];

const stackRegistry = [
  {
    layer: "Languages",
    items: [
      { name: "Python", confidence: "High" },
      { name: "Java", confidence: "Medium" },
      { name: "PHP", confidence: "High" },
      { name: "JavaScript / TypeScript", confidence: "High" },
    ],
  },
  {
    layer: "Frameworks",
    items: [
      { name: "Django", confidence: "High" },
      { name: "Laravel", confidence: "High" },
      { name: "React", confidence: "High" },
      { name: "React Native", confidence: "Medium" },
    ],
  },
  {
    layer: "Data",
    items: [
      { name: "MySQL", confidence: "High" },
      { name: "PostgreSQL", confidence: "High" },
      { name: "MongoDB", confidence: "Medium" },
    ],
  },
  {
    layer: "Infra / DevOps",
    items: [
      { name: "AWS", confidence: "Medium" },
      { name: "Docker", confidence: "Medium" },
      { name: "Kubernetes", confidence: "Low" },
    ],
  },
  {
    layer: "Tooling",
    items: [
      { name: "Git", confidence: "High" },
      { name: "GitHub Actions", confidence: "Medium" },
    ],
  },
];

export default function Work() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          {/* Page Header */}
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-4 font-mono text-sm">
              <span className="text-primary">GET</span>
              <span className="text-foreground">/work</span>
              <span className="text-primary">HTTP/1.1</span>
              <span className="text-ok ml-auto">200 OK</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Request log of projects. Each entry is a real build — expand to inspect
              the response body.
            </p>
          </div>

          {/* Projects as Request Log */}
          <div className="mb-16">
            <CodeDivider label="Projects" />
            <div className="space-y-3 mt-6">
              {projects.map((project) => (
                <ProjectLogEntry key={project.slug} project={project} />
              ))}
            </div>
          </div>

          {/* Stack Registry */}
          <div>
            <CodeDivider label="Stack Registry" />
            <div className="mt-6 space-y-8">
              {stackRegistry.map((layer) => (
                <div key={layer.layer}>
                  <div className="font-mono text-xs text-primary mb-3 flex items-center gap-2">
                    <span>//</span>
                    {layer.layer}
                  </div>
                  <table className="w-full text-sm font-mono">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 text-muted-foreground">Technology</th>
                        <th className="text-right py-2 text-muted-foreground">Confidence</th>
                      </tr>
                    </thead>
                    <tbody>
                      {layer.items.map((item) => (
                        <tr key={item.name} className="border-b border-border/50">
                          <td className="py-2 text-foreground">{item.name}</td>
                          <td className="py-2 text-right">
                            <span
                              className={`px-2 py-0.5 rounded text-xs font-mono ${
                                item.confidence === "High"
                                  ? "bg-ok/10 text-ok"
                                  : item.confidence === "Medium"
                                  ? "bg-warn/10 text-warn"
                                  : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {item.confidence}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function ProjectLogEntry({ project }: { project: typeof projects[0] }) {
  return (
    <div className="bg-card border border-border rounded-sm overflow-hidden">
      {/* Request line */}
      <div className="px-4 py-3 bg-secondary/50 border-b border-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="font-mono text-sm flex items-center gap-2">
          <span className="text-primary">GET</span>
          <span className="text-foreground">/work/{project.slug}</span>
          <span className="text-primary">HTTP/1.1</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-ok font-mono text-xs">200 OK</span>
          <Link
            to={`/work/${project.slug}`}
            className="text-primary hover:text-foreground transition-colors font-mono text-sm focus-visible-ring"
          >
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
      {/* Response body - expandable */}
      <div className="p-4 space-y-3">
        <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <TechTag key={tech}>{tech}</TechTag>
          ))}
        </div>
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-xs text-primary hover:text-foreground transition-colors"
        >
          <Github className="h-3 w-3" />
          View Repository
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}