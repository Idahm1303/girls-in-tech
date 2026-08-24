"use client";

import { useEffect, useRef } from "react";

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.15 }
    );
    if (ref.current) {
      ref.current.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={ref} className="py-20 lg:py-28 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <p className="text-teal font-semibold text-sm tracking-widest uppercase mb-3">
            Get to Know Me
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-deep">
            About Me
          </h2>
          <div className="mt-4 w-20 h-1 bg-teal rounded-full mx-auto" />
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          {/* Main content */}
          <div className="lg:col-span-3 space-y-6 reveal">
            <p className="text-gray-700 text-lg leading-relaxed font-medium">
              &ldquo;A driven individual with a positive outlook.&rdquo; Works efficiently with diverse groups of people, a fast learner who adapts well to change and pressure, friendly with an upbeat attitude, ambitious and hardworking, committed to excellence, an excellent communicator and good listener.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              I am a final-year Computer Science Diploma student at Tshwane University of Technology (Faculty of ICT), actively serving as Chairperson for Girls in Tech across three campuses. My focus centers on AI software development, project management, and community leadership within the technology space.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Currently, I manage end-to-end delivery of an innovative AI-powered Digital Career Guidance System combining OCR-based result extraction, APS calculation, and a university recommendation engine. Combining deep technical fundamentals with extensive professional leadership, I strive to empower women in STEM while building impactful digital solutions.
            </p>
          </div>

          {/* Quick info cards */}
          <div className="lg:col-span-2 space-y-4 reveal">
            {[
              { label: "Name", value: "Idah Mokwena-Maloleke" },
              { label: "Role", value: "Girls in Tech Chairperson & AI Dev" },
              { label: "Location", value: "Kirkney, Pretoria North" },
              { label: "Email", value: "mamorakane.mokwena@gmail.com", href: "mailto:mamorakane.mokwena@gmail.com" },
              { label: "Phone", value: "074 467 9448", href: "tel:0744679448" },
              { label: "LinkedIn", value: "linkedin.com/in/idah-mokwena", href: "https://linkedin.com/in/idah-mokwena" },
              { label: "GitHub", value: "github.com/Idahm1303", href: "https://github.com/Idahm1303" },
              { label: "Status", value: "Available Immediately" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-xs font-semibold text-gray-400 w-24 flex-shrink-0 uppercase tracking-wider mt-0.5">
                  {item.label}
                </span>
                {item.href ? (
                  <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-teal hover:text-teal-light transition-colors font-medium text-sm break-all">
                    {item.value}
                  </a>
                ) : (
                  <span className="text-navy-deep font-medium text-sm">{item.value}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
