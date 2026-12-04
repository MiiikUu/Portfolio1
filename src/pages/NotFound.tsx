import { Layout } from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

export default function NotFound() {
  const location = useLocation();

  return (
    <Layout>
      <section className="flex min-h-[70vh] items-center justify-center">
        <div className="container text-center">
          <div className="font-mono text-sm text-primary mb-4">404 Not Found</div>
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
            command not found: <span className="text-primary">{location.pathname}</span>
          </h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto leading-relaxed">
            The path you requested doesn't exist. Check your spelling or try a valid route.
          </p>
          <Link
            to="/"
            className="inline-flex items-center font-mono text-sm text-muted-foreground hover:text-primary transition-colors link-underline"
          >
            <span className="text-primary mr-2">$</span>
            cd ~
          </Link>
        </div>
      </section>
    </Layout>
  );
}