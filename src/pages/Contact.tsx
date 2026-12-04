import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { Github, Mail, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <Layout>
      <section className="py-20">
        <div className="container">
          {/* Page Header */}
          <div className="max-w-2xl mb-12">
            <div className="font-mono text-sm text-primary mb-4 flex items-center gap-3">
              <span>GET</span>
              <span>/contact</span>
              <span>HTTP/1.1</span>
              <span className="text-ok ml-auto">200 OK</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Contact</h1>
            <p className="text-muted-foreground leading-relaxed">
              Open to internships and junior backend/software engineering roles.
              The fastest way to reach me is email; my code lives on GitHub.
            </p>
          </div>

          <div className="space-y-8 max-w-2xl">
            {/* Email */}
            <a
              href="mailto:aspaciopaul438@gmail.com"
              className="flex items-center gap-4 p-6 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors group"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-secondary rounded-lg group-hover:bg-primary/10 transition-colors">
                <Mail className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="flex-1">
                <p className="font-mono text-sm text-foreground group-hover:text-primary transition-colors">
                  Email
                </p>
                <p className="font-mono text-base text-primary">aspaciopaul438@gmail.com</p>
              </div>
              <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/MiiikUu"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-6 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors group"
            >
              <div className="flex items-center justify-center w-12 h-12 bg-secondary rounded-lg group-hover:bg-primary/10 transition-colors">
                <Github className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div className="flex-1">
                <p className="font-mono text-sm text-foreground group-hover:text-primary transition-colors">
                  GitHub
                </p>
                <p className="font-mono text-base text-primary">github.com/MiiikUu</p>
              </div>
              <ExternalLink className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>

            {/* Availability */}
            <div className="pt-4 border-t border-border">
              <CodeDivider label="Availability" />
              <div className="mt-4 space-y-2 font-mono text-sm text-muted-foreground">
                <p><span className="text-primary">//</span> Open to internships and junior backend/software roles</p>
                <p><span className="text-primary">//</span> Available for remote or hybrid (Cavite / NCR)</p>
                <p><span className="text-primary">//</span> Response time: usually within 24 hours</p>
              </div>
            </div>

            {/* Back */}
            <div className="pt-4 border-t border-border">
              <Link
                to="/"
                className="inline-flex items-center font-mono text-sm text-muted-foreground hover:text-primary transition-colors link-underline"
              >
                <span className="text-primary mr-2">$</span>
                cd ~
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}