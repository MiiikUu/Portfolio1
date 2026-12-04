import { useParams, Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { CodeDivider } from "@/components/ui/CodeDivider";
import { TechTag } from "@/components/ui/TechTag";
import { ArrowLeft, ExternalLink, Github, ArrowRight } from "lucide-react";

interface ProjectData {
  slug: string;
  name: string;
  description: string;
  fullDescription: string;
  stack: string[];
  repo: string;
  challenges: string[];
  features: string[];
  architectureSvg: React.ReactNode;
}

const projectsData: Record<string, ProjectData> = {
  reserba: {
    slug: "reserba",
    name: "Reserba",
    description: "Barangay hall reservation system for Sampaloc II, Dasmariñas City.",
    fullDescription:
      "A complete reservation and management system for a barangay hall. Residents can book facilities and borrow equipment online. Staff manage the queue, walk-in bookings, equipment handovers, returns, and cash collection. Administrators handle accounts, reports, audit trails, and backups. Built as a Laravel REST API serving a React frontend with PostgreSQL.",
    stack: ["Laravel", "React", "PostgreSQL"],
    repo: "https://github.com/MiiikUu/Reservation-Management-System",
    challenges: [
      "Designing a fair queue system that handles both online reservations and walk-ins",
      "Tracking equipment handovers and returns with accountability",
      "Cash collection workflow with audit trail for transparency",
      "Role-based access control for residents, staff, and admins",
    ],
    features: [
      "Online facility booking with real-time availability",
      "Equipment borrowing with barcode/serial tracking",
      "Staff dashboard: queue, walk-ins, handovers, returns, cash",
      "Admin panel: accounts, reports, audit logs, backups",
      "Role-based permissions (resident / staff / admin)",
    ],
    architectureSvg: (
      <svg
        viewBox="0 0 720 420"
        className="w-full max-w-3xl mx-auto"
        role="img"
        aria-label="Reserba system architecture"
      >
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="#5CC8FF" />
          </marker>
        </defs>
        {/* Client layer */}
        <rect x="40" y="40" width="200" height="100" rx="8" fill="#151A1F" stroke="#232A31" strokeWidth="1.5" />
        <text x="140" y="75" textAnchor="middle" fill="#E8EAED" fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">Resident / Staff</text>
        <text x="140" y="100" textAnchor="middle" fill="#9AA3AB" fontFamily="JetBrains Mono" fontSize="11">React SPA</text>
        <text x="140" y="118" textAnchor="middle" fill="#9AA3AB" fontFamily="JetBrains Mono" fontSize="11">Browser / Mobile</text>

        {/* API Gateway */}
        <rect x="260" y="55" width="200" height="70" rx="8" fill="#151A1F" stroke="#5CC8FF" strokeWidth="1.5" />
        <text x="360" y="80" textAnchor="middle" fill="#5CC8FF" fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">Laravel API</text>
        <text x="360" y="100" textAnchor="middle" fill="#9AA3AB" fontFamily="JetBrains Mono" fontSize="11">REST + Sanctum Auth</text>

        {/* Services */}
        <g fontFamily="JetBrains Mono" fontSize="11" fill="#9AA3AB">
          <rect x="40" y="170" width="150" height="60" rx="6" fill="#151A1F" stroke="#232A31" strokeWidth="1" />
          <text x="115" y="192" textAnchor="middle" fill="#E8EAED" fontWeight="600" fontSize="12">Booking</text>
          <text x="115" y="210" textAnchor="middle">Scheduling</text>
          <text x="115" y="228" textAnchor="middle">Availability</text>

          <rect x="210" y="170" width="150" height="60" rx="6" fill="#151A1F" stroke="#232A31" strokeWidth="1" />
          <text x="285" y="192" textAnchor="middle" fill="#E8EAED" fontWeight="600" fontSize="12">Queue</text>
          <text x="285" y="210" textAnchor="middle">Walk-ins</text>
          <text x="285" y="228" textAnchor="middle">Priority</text>

          <rect x="380" y="170" width="150" height="60" rx="6" fill="#151A1F" stroke="#232A31" strokeWidth="1" />
          <text x="455" y="192" textAnchor="middle" fill="#E8EAED" fontWeight="600" fontSize="12">Inventory</text>
          <text x="455" y="210" textAnchor="middle">Equipment</text>
          <text x="455" y="228" textAnchor="middle">Handovers</text>

          <rect x="550" y="170" width="150" height="60" rx="6" fill="#151A1F" stroke="#232A31" strokeWidth="1" />
          <text x="625" y="192" textAnchor="middle" fill="#E8EAED" fontWeight="600" fontSize="12">Cashier</text>
          <text x="625" y="210" textAnchor="middle">Collection</text>
          <text x="625" y="228" textAnchor="middle">Receipts</text>
        </g>

        {/* Database */}
        <rect x="260" y="270" width="200" height="80" rx="8" fill="#0E1114" stroke="#5CC8FF" strokeWidth="1.5" strokeDasharray="5,5" />
        <ellipse cx="360" cy="270" rx="100" ry="12" fill="#151A1F" stroke="#5CC8FF" strokeWidth="1.5" strokeDasharray="5,5" />
        <text x="360" y="295" textAnchor="middle" fill="#5CC8FF" fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">PostgreSQL</text>
        <text x="360" y="315" textAnchor="middle" fill="#9AA3AB" fontFamily="JetBrains Mono" fontSize="11">Bookings, Users, Inventory,</text>
        <text x="360" y="330" textAnchor="middle" fill="#9AA3AB" fontFamily="JetBrains Mono" fontSize="11">Audit Logs, Cash Records</text>

        {/* Admin panel */}
        <rect x="40" y="360" width="200" height="40" rx="6" fill="#151A1F" stroke="#232A31" strokeWidth="1" />
        <text x="140" y="383" textAnchor="middle" fill="#E8EAED" fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">Admin Panel</text>
        <text x="140" y="398" textAnchor="middle" fill="#9AA3AB" fontFamily="JetBrains Mono" fontSize="10">Reports / Audit / Backup</text>

        {/* Arrows */}
        <path d="M240 90 L260 90" stroke="#5CC8FF" strokeWidth="2" markerEnd="url(#arrowhead)" fill="none" />
        <path d="M460 90 L480 90" stroke="#5CC8FF" strokeWidth="2" markerEnd="url(#arrowhead)" fill="none" />
        <path d="M360 125 L360 160" stroke="#5CC8FF" strokeWidth="1.5" markerEnd="url(#arrowhead)" fill="none" />
        <path d="M360 350 L360 360" stroke="#5CC8FF" strokeWidth="1.5" markerEnd="url(#arrowhead)" fill="none" />
        <path d="M360 125 L115 170" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead)" fill="none" opacity="0.6" />
        <path d="M360 125 L285 170" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead)" fill="none" opacity="0.6" />
        <path d="M360 125 L455 170" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead)" fill="none" opacity="0.6" />
        <path d="M360 125 L625 170" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead)" fill="none" opacity="0.6" />
        <path d="M115 230 L115 260" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead)" fill="none" opacity="0.6" />
        <path d="M285 230 L285 260" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead)" fill="none" opacity="0.6" />
        <path d="M455 230 L455 260" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead)" fill="none" opacity="0.6" />
        <path d="M625 230 L625 260" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead)" fill="none" opacity="0.6" />
      </svg>
    ),
  },
  ecogai: {
    slug: "ecogai",
    name: "Ecogai",
    description: "Full-stack mobile app for pollution monitoring, AI health recommendations, and safe-route navigation.",
    fullDescription:
      "A cross-platform mobile application that helps users monitor real-time pollution levels, receive AI-powered health recommendations based on air quality, and navigate away from heavily polluted zones. The React Native frontend consumes a Django REST API that aggregates environmental data and runs inference for personalized health guidance.",
    stack: ["React Native", "Django", "PostgreSQL"],
    repo: "https://github.com/MiiikUu/Ecogai-Project",
    challenges: [
      "Integrating multiple air-quality data sources with different update frequencies",
      "Running AI inference for health recommendations within mobile latency budgets",
      "Battery-efficient background location tracking for route alerts",
      "Offline-first caching for pollution data when connectivity is poor",
    ],
    features: [
      "Real-time AQI map with color-coded pollution zones",
      "AI health recommendations (activity limits, mask guidance, hydration)",
      "Safe-route navigation avoiding high-pollution corridors",
      "Push alerts when entering hazardous zones",
      "Historical trends and personal exposure dashboard",
    ],
    architectureSvg: (
      <svg
        viewBox="0 0 720 420"
        className="w-full max-w-3xl mx-auto"
        role="img"
        aria-label="Ecogai system architecture"
      >
        <defs>
          <marker
            id="arrowhead2"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="#5CC8FF" />
          </marker>
        </defs>
        {/* Mobile Client */}
        <rect x="40" y="40" width="200" height="100" rx="8" fill="#151A1F" stroke="#232A31" strokeWidth="1.5" />
        <text x="140" y="75" textAnchor="middle" fill="#E8EAED" fontFamily="JetBrains Mono" fontSize="14" fontWeight="600">Mobile App</text>
        <text x="140" y="100" textAnchor="middle" fill="#9AA3AB" fontFamily="JetBrains Mono" fontSize="11">React Native</text>
        <text x="140" y="118" textAnchor="middle" fill="#9AA3AB" fontFamily="JetBrains Mono" fontSize="11">iOS / Android</text>

        {/* API Gateway */}
        <rect x="260" y="55" width="200" height="70" rx="8" fill="#151A1F" stroke="#5CC8FF" strokeWidth="1.5" />
        <text x="360" y="80" textAnchor="middle" fill="#5CC8FF" fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">Django API</text>
        <text x="360" y="100" textAnchor="middle" fill="#9AA3AB" fontFamily="JetBrains Mono" fontSize="11">REST + JWT Auth</text>

        {/* Services */}
        <g fontFamily="JetBrains Mono" fontSize="11" fill="#9AA3AB">
          <rect x="40" y="170" width="160" height="60" rx="6" fill="#151A1F" stroke="#232A31" strokeWidth="1" />
          <text x="120" y="192" textAnchor="middle" fill="#E8EAED" fontWeight="600" fontSize="12">AQI Ingestion</text>
          <text x="120" y="210" textAnchor="middle">Multi-source</text>
          <text x="120" y="228" textAnchor="middle">Normalization</text>

          <rect x="220" y="170" width="160" height="60" rx="6" fill="#151A1F" stroke="#5CC8FF" strokeWidth="1.5" />
          <text x="300" y="192" textAnchor="middle" fill="#5CC8FF" fontWeight="600" fontSize="12">AI Health Engine</text>
          <text x="300" y="210" textAnchor="middle">Inference</text>
          <text x="300" y="228" textAnchor="middle">Personalization</text>

          <rect x="400" y="170" width="160" height="60" rx="6" fill="#151A1F" stroke="#232A31" strokeWidth="1" />
          <text x="480" y="192" textAnchor="middle" fill="#E8EAED" fontWeight="600" fontSize="12">Routing</text>
          <text x="480" y="210" textAnchor="middle">Safe Path</text>
          <text x="480" y="228" textAnchor="middle">Cost Function</text>

          <rect x="580" y="170" width="120" height="60" rx="6" fill="#151A1F" stroke="#232A31" strokeWidth="1" />
          <text x="640" y="192" textAnchor="middle" fill="#E8EAED" fontWeight="600" fontSize="12">Alerts</text>
          <text x="640" y="210" textAnchor="middle">Push / Local</text>
          <text x="640" y="228" textAnchor="middle">Thresholds</text>
        </g>

        {/* Database */}
        <rect x="260" y="270" width="200" height="80" rx="8" fill="#0E1114" stroke="#5CC8FF" strokeWidth="1.5" strokeDasharray="5,5" />
        <ellipse cx="360" cy="270" rx="100" ry="12" fill="#151A1F" stroke="#5CC8FF" strokeWidth="1.5" strokeDasharray="5,5" />
        <text x="360" y="295" textAnchor="middle" fill="#5CC8FF" fontFamily="JetBrains Mono" fontSize="13" fontWeight="600">PostgreSQL</text>
        <text x="360" y="315" textAnchor="middle" fill="#9AA3AB" fontFamily="JetBrains Mono" fontSize="11">AQI History, User Profiles,</text>
        <text x="360" y="330" textAnchor="middle" fill="#9AA3AB" fontFamily="JetBrains Mono" fontSize="11">Health Recs, Alert Logs</text>

        {/* External data sources */}
        <rect x="40" y="360" width="200" height="40" rx="6" fill="#151A1F" stroke="#232A31" strokeWidth="1" strokeDasharray="3,3" />
        <text x="140" y="383" textAnchor="middle" fill="#E8EAED" fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">External AQI APIs</text>
        <text x="140" y="398" textAnchor="middle" fill="#9AA3AB" fontFamily="JetBrains Mono" fontSize="10">OpenWeather, AirVisual, etc.</text>

        {/* Map provider */}
        <rect x="580" y="360" width="120" height="40" rx="6" fill="#151A1F" stroke="#232A31" strokeWidth="1" strokeDasharray="3,3" />
        <text x="640" y="383" textAnchor="middle" fill="#E8EAED" fontFamily="JetBrains Mono" fontSize="12" fontWeight="600">Map Provider</text>
        <text x="640" y="398" textAnchor="middle" fill="#9AA3AB" fontFamily="JetBrains Mono" fontSize="10">OSM / Mapbox</text>

        {/* Arrows */}
        <path d="M240 90 L260 90" stroke="#5CC8FF" strokeWidth="2" markerEnd="url(#arrowhead2)" fill="none" />
        <path d="M460 90 L480 90" stroke="#5CC8FF" strokeWidth="2" markerEnd="url(#arrowhead2)" fill="none" />
        <path d="M360 125 L360 160" stroke="#5CC8FF" strokeWidth="1.5" markerEnd="url(#arrowhead2)" fill="none" />
        <path d="M360 350 L360 360" stroke="#5CC8FF" strokeWidth="1.5" markerEnd="url(#arrowhead2)" fill="none" />
        <path d="M360 125 L120 170" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead2)" fill="none" opacity="0.6" />
        <path d="M360 125 L300 170" stroke="#5CC8FF" strokeWidth="1.5" markerEnd="url(#arrowhead2)" fill="none" opacity="0.8" />
        <path d="M360 125 L480 170" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead2)" fill="none" opacity="0.6" />
        <path d="M360 125 L640 170" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead2)" fill="none" opacity="0.6" />
        <path d="M120 230 L120 260" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead2)" fill="none" opacity="0.6" />
        <path d="M300 230 L300 260" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead2)" fill="none" opacity="0.6" />
        <path d="M480 230 L480 260" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead2)" fill="none" opacity="0.6" />
        <path d="M640 230 L640 260" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead2)" fill="none" opacity="0.6" />
        <path d="M140 360 L140 340" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead2)" fill="none" opacity="0.5" />
        <path d="M640 360 L640 340" stroke="#5CC8FF" strokeWidth="1" strokeDasharray="3,3" markerEnd="url(#arrowhead2)" fill="none" opacity="0.5" />
      </svg>
    ),
  },
};

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? projectsData[slug] : null;

  if (!project) {
    return (
      <Layout>
        <section className="py-20">
          <div className="container">
            <div className="text-center">
              <div className="font-mono text-sm text-primary mb-4">404 Not Found</div>
              <h1 className="text-3xl font-bold text-foreground mb-4">Project Not Found</h1>
              <p className="text-muted-foreground mb-8">The project you're looking for doesn't exist.</p>
              <a
                href="/work"
                className="inline-flex items-center font-mono text-sm text-muted-foreground hover:text-primary transition-colors link-underline"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Work
              </a>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  // Determine prev/next for navigation
  const slugs = Object.keys(projectsData);
  const currentIndex = slugs.indexOf(slug);
  const prevSlug = currentIndex > 0 ? slugs[currentIndex - 1] : null;
  const nextSlug = currentIndex < slugs.length - 1 ? slugs[currentIndex + 1] : null;

  return (
    <Layout>
      <section className="py-20">
        <div className="container max-w-4xl">
          {/* Endpoint Header */}
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="font-mono text-sm flex items-center gap-3">
              <span className="text-primary">GET</span>
              <span className="text-foreground">/work/{slug}</span>
              <span className="text-primary">HTTP/1.1</span>
              <span className="text-ok ml-auto">200 OK</span>
            </div>
            <div className="flex items-center gap-2">
              {prevSlug && (
                <Link
                  to={`/work/${prevSlug}`}
                  className="text-primary hover:text-foreground transition-colors font-mono text-sm focus-visible-ring"
                  aria-label={`Previous: ${projectsData[prevSlug].name}`}
                >
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              )}
              {nextSlug && (
                <Link
                  to={`/work/${nextSlug}`}
                  className="text-primary hover:text-foreground transition-colors font-mono text-sm focus-visible-ring"
                  aria-label={`Next: ${projectsData[nextSlug].name}`}
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>

          {/* Project Header */}
          <div className="mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{project.name}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">{project.fullDescription}</p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.stack.map((tech) => (
                <TechTag key={tech}>{tech}</TechTag>
              ))}
            </div>

            {/* Repo Link */}
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:text-foreground transition-colors"
            >
              <Github className="h-4 w-4" />
              Repository
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Architecture Diagram */}
          <div className="mb-12">
            <CodeDivider label="Architecture" />
            <div className="mt-6 bg-card border border-border rounded-lg p-6">
              {project.architectureSvg}
            </div>
          </div>

          {/* Challenges */}
          <div className="mb-12">
            <CodeDivider label="Challenges" />
            <ul className="space-y-3 mt-4">
              {project.challenges.map((challenge, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="font-mono text-primary mt-1">→</span>
                  <span className="text-muted-foreground">{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Features */}
          <div className="mb-12">
            <CodeDivider label="Features" />
            <ul className="space-y-3 mt-4">
              {project.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="font-mono text-ok mt-1">✓</span>
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Work */}
          <div className="pt-8 border-t border-border">
            <Link
              to="/work"
              className="inline-flex items-center font-mono text-sm text-muted-foreground hover:text-primary transition-colors link-underline"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Work
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}