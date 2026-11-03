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
              I am a Full Stack Engineer with a strong interest in building practical, people-centered digital solutions. I combine technical development skills with project leadership, communication, and a passion for creating technology that solves real-world problems.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              I am currently completing my final year in Computer Science at Tshwane University of Technology while working as a Full Stack Engineer in a Work-Integrated Learning role at 4IR Research Lab. I also serve as Chairperson for Girls in Tech and Faculty of ICT Brand Ambassador, where I support women in STEM and promote digital opportunity across campus communities.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              My work spans full-stack web development, AI-enabled systems, project delivery, and community impact. I am passionate about building innovative solutions, mentoring others, and contributing to the growth of technology and leadership in South Africa.
            </p>
          </div>

          {/* Quick info cards */}
          <div className="lg:col-span-2 space-y-4 reveal">
            {[
              { label: "Name", value: "Idah Mokwena-Maloleke" },
              { label: "Role", value: "Full Stack Engineer & AI Dev" },
              { label: "Location", value: "Kirkney, Pretoria North" },
              { label: "Email", value: "mamorakane.mokwena@gmail.com", href: "mailto:mamorakane.mokwena@gmail.com" },
              { label: "Phone", value: "074 467 9448", href: "tel:0744679448" },
              { label: "Portfolio", value: "idah-mokwena.vercel.app", href: "https://idah-mokwena.vercel.app/" },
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
