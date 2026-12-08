"use client";

import { useState, useEffect, useRef } from "react";

interface ProjectCardProps {
  title: string;
  category: string;
  company: string;
  description: string;
  details: string[];
  liveUrl?: string;
}

export function ProjectCard({ title, category, company, description, details, liveUrl }: ProjectCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100 hover:border-teal/20 flex flex-col h-full">
      {/* Teal accent bar */}
      <div className="h-1 bg-gradient-to-r from-teal to-teal-light" />

      <div className="p-6 lg:p-8 flex flex-col flex-grow">
        {/* Category tag */}
        <span className="inline-block px-3 py-1 bg-teal/10 text-teal text-xs font-bold rounded-full uppercase tracking-wider mb-4 w-fit">
          {category}
        </span>

        <h3 className="text-xl font-bold text-navy-deep mb-2 group-hover:text-teal transition-colors">
          {title}
        </h3>
        <p className="text-teal font-medium text-sm mb-4">{company}</p>
        <p className="text-gray-700 text-sm leading-relaxed mb-4 flex-grow">{description}</p>

        {/* Expandable details */}
        <div className={`overflow-hidden transition-all duration-500 ${isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
          <ul className="space-y-2 mb-4 pt-2 border-t border-gray-100">
            {details.map((detail, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                <svg className="w-4 h-4 text-teal mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75" />
                </svg>
                {detail}
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="inline-flex items-center gap-1 text-teal text-sm font-semibold hover:text-teal-light transition-colors group/btn mt-auto pt-2"
        >
          {isExpanded ? "Show less" : "View details"}
          <svg
            className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 justify-center mt-4 px-5 py-2.5 bg-teal text-white text-sm font-semibold rounded-full hover:bg-teal-light transition-colors"
          >
            View live app
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 0L18 3m0 0v6m0-6h-6" />
            </svg>
          </a>
        )}
      </div>
    </div>
  );
}

const projects = [
  {
    title: "Digital Career Guidance System",
    category: "AI & System Architecture",
    company: "TUT (2025–Present)",
    description:
      "An AI-powered platform combining OCR-based matric result extraction, APS score calculation, and a university recommendation engine; includes complete ERD system design.",
    details: [
      "OCR integration for automated matric certificate scanning and grade extraction",
      "Dynamic APS score calculation engine tuned for South African higher education entry requirements",
      "Automated university & qualification recommendation matching algorithm",
      "Complete Entity-Relationship Diagram (ERD) & system architecture designed using Mermaid.js",
      "Featured and presented at academic showcase event",
    ],
  },
  {
    title: "Girls in Tech Community Platform",
    category: "Web Platform & Ambassador",
    company: "TUT Faculty of ICT (2025–Present)",
    description:
      "Academic community platform for women in tech featuring WIL (Work-Integrated Learning) listings, mentorship matching, event hub, and scholarship discovery.",
    details: [
      "Community platform connecting female ICT students across three TUT campuses",
      "Work-Integrated Learning (WIL) internship and graduate opportunity directory",
      "Mentorship matching and event management module for faculty workshops and AI Week",
      "Scholarship hub highlighting financial aid and professional development opportunities",
    ],
    liveUrl: "https://girls-in-tech-alpha.vercel.app",
  },
  {
    title: '"Assist a Girl to Apply" Outreach Campaign',
    category: "Community Outreach & Events",
    company: "Girls in Tech — TUT",
    description:
      "Township schools outreach initiative aiding high school girls with university applications; drafted the event's opening speech and served as Master of Ceremonies (MC).",
    details: [
      "Community outreach campaign empowering young women in township high schools",
      "Hands-on guidance on online university application workflows and STEM career pathways",
      "Drafted opening speech and served as Master of Ceremonies (MC) for launch event",
      "Coordinated with sponsors, faculty members, and student volunteers",
    ],
  },
  {
    title: "My Portfolio",
    category: "Portfolio Website",
    company: "Personal Project",
    description:
      "My live portfolio website, showcasing my background, experience, skills, and work.",
    details: [
      "Personal website highlighting my professional profile and project work",
    ],
    liveUrl: "https://idah-mokwena.vercel.app/",
  },
  {
    title: "AgriOpportunity",
    category: "Web Application",
    company: "Personal Project",
    description:
      "A live application focused on agricultural opportunities.",
    details: [
      "Explore the live AgriOpportunity application",
    ],
    liveUrl: "https://agriopportunity.vercel.app/",
  },
  {
    title: "Second Chance Access Hub",
    category: "Education Access Platform",
    company: "Personal Project · In Progress",
    description:
      "A web platform focused on helping people explore second-chance education and access opportunities.",
    details: [
      "Currently in development",
      "Visit the live application to explore the project",
    ],
    liveUrl: "https://second-chance-access-hub.vercel.app/",
  },
];

export default function ProjectsSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) {
      ref.current.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={ref} className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <p className="text-teal font-semibold text-sm tracking-widest uppercase mb-3">
            Real-World Impact
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-deep">
            Projects
          </h2>
          <div className="mt-4 w-20 h-1 bg-teal rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div key={i} className="reveal flex" style={{ transitionDelay: `${i * 100}ms` }}>
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
