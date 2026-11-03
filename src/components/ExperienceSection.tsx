"use client";

import { useEffect, useRef } from "react";

interface TimelineItemProps {
  role: string;
  company: string;
  dates: string;
  description: string;
  details?: string[];
  isCurrent?: boolean;
}

export function TimelineItem({ role, company, dates, description, details, isCurrent }: TimelineItemProps) {
  return (
    <div className="relative pl-10 pb-12 last:pb-0 group">
      {/* Timeline line */}
      <div className="absolute left-[15px] top-2 bottom-0 w-0.5 bg-navy-deep/10 group-last:hidden" />
      {/* Timeline dot */}
      <div className={`absolute left-1.5 top-2 w-5 h-5 rounded-full border-4 transition-colors ${
        isCurrent ? "bg-teal border-teal/30" : "bg-white border-navy-deep/20 group-hover:border-teal"
      }`} />

      <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 border border-gray-100">
        <div className="flex flex-wrap items-start gap-3 mb-2">
          <h3 className="text-lg font-bold text-navy-deep">{role}</h3>
          {isCurrent && (
            <span className="px-2.5 py-0.5 bg-teal/15 text-teal text-xs font-bold rounded-full uppercase tracking-wider">
              Current
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="text-teal font-semibold text-sm">{company}</span>
          <span className="text-gray-400 text-sm">•</span>
          <span className="text-gray-400 text-sm">{dates}</span>
        </div>
        <p className="text-gray-700 text-sm leading-relaxed mb-3">{description}</p>

        {details && details.length > 0 && (
          <ul className="space-y-2 pt-2 border-t border-gray-100">
            {details.map((detail, i) => (
              <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-gray-700">
                <svg className="w-4 h-4 text-teal mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75" />
                </svg>
                {detail}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const leadership = [
  {
    role: "Chairperson, Girls in Tech",
    company: "TUT Faculty of ICT",
    dates: "January 2025 – To Date",
    description: "Executive leadership and campus-wide initiative lead empowering women in technology across three campuses.",
    details: [
      "Serves as Faculty Marketing Officer, handling all marketing activities for the entire Faculty of ICT across all three campuses",
      "Leads a faculty-wide initiative building an academic community platform for women in tech, featuring WIL listings, mentorship, events, and scholarships",
      "Organises and markets AI Week and all ICT faculty events across the three campuses",
      "Led the 'Assist a Girl to Apply' outreach event at township schools, including drafting the event's opening speech and serving as MC",
    ],
    isCurrent: true,
  },
  {
    role: "Project Manager & AI Developer, Digital Career Guidance System",
    company: "Tshwane University of Technology",
    dates: "2025 – Present",
    description: "End-to-end technical project delivery of an AI-powered academic recommendation platform.",
    details: [
      "Manages end-to-end delivery of an AI-powered career guidance platform combining OCR-based matric result extraction, APS score calculation, and a university recommendation engine",
      "Designed the system's entity-relationship model and presented the system at an academic showcase",
    ],
    isCurrent: true,
  },
];

const experiences = [
  {
    role: "Full Stack Engineer",
    company: "4IR Research Lab",
    dates: "August 2026 – To Date",
    description: "Working in a Work-Integrated Learning role, developing and maintaining full stack web applications and digital solutions that support research and innovation initiatives.",
    details: [
      "Designing and building full stack applications using modern web technologies",
      "Collaborating with research and technical teams to deliver user-focused digital solutions",
      "Contributing to the development lifecycle from planning and implementation to testing and deployment",
    ],
    isCurrent: true,
  },
  {
    role: "Girls in Tech Ambassador / Faculty of ICT Brand Ambassador",
    company: "Tshwane University of Technology",
    dates: "March 2025 – To Date",
    description: "Managing faculty media communications, event promotion, and outreach initiatives across TUT ICT campuses.",
    isCurrent: true,
  },
  {
    role: "Team Leader: Sales",
    company: "PWG Advisory",
    dates: "August 2018 – 2023",
    description: "Led sales operations, managed team performance, facilitated training programs, and enforced compliance standards.",
  },
  {
    role: "Sales Representative",
    company: "Assupol Life",
    dates: "March 2014 – May 2016",
    description: "Managed client portfolios, performed needs analyses, and delivered financial products with high customer satisfaction.",
  },
  {
    role: "Administrator: IT Service Desk Technician",
    company: "Assupol Life",
    dates: "July 2011 – February 2013",
    description: "Provided 1st line IT support and service desk administration, technical troubleshooting, and user assistance.",
  },
  {
    role: "Operational Service Desk Technician / Public Liaison Officer / Investigator",
    company: "SITA — Presidential Hotline & National Contact Centre",
    dates: "January 2009 – May 2011",
    description: "Investigated and resolved Correctional Services and Presidential Hotline complaints with cross-directorate coordination.",
  },
  {
    role: "Fraud Department: Card Controller",
    company: "ABSA Bank",
    dates: "November 2007 – December 2008",
    description: "Monitored fraudulent card activity, managed card replacements, and verified client accounts.",
  },
  {
    role: "Administrative Clerk",
    company: "Department of Education — Baxoxele Primary School",
    dates: "April 2007 – October 2007",
    description: "Provided administrative support, document processing, filing, and record keeping.",
  },
];

export default function ExperienceSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.05 }
    );
    if (ref.current) {
      ref.current.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={ref} className="py-20 lg:py-28 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <p className="text-teal font-semibold text-sm tracking-widest uppercase mb-3">
            Leadership &amp; Career History
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-deep">
            Experience &amp; Leadership
          </h2>
          <div className="mt-4 w-20 h-1 bg-teal rounded-full mx-auto" />
        </div>

        {/* Leadership & Additional Roles */}
        <div className="max-w-3xl mx-auto mb-16">
          <h3 className="text-xl font-bold text-navy-deep mb-6 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-teal" />
            Leadership &amp; Key Initiatives
          </h3>
          {leadership.map((lead, i) => (
            <div key={i} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
              <TimelineItem {...lead} />
            </div>
          ))}
        </div>

        {/* Career Timeline */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-xl font-bold text-navy-deep mb-6 flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-teal" />
            Career History
          </h3>
          {experiences.map((exp, i) => (
            <div key={i} className="reveal" style={{ transitionDelay: `${i * 80}ms` }}>
              <TimelineItem {...exp} />
            </div>
          ))}

          {/* Note */}
          <div className="mt-8 text-center text-sm text-gray-500 italic">
            Full role details available on request.
          </div>
        </div>
      </div>
    </section>
  );
}
