"use client";

import { useEffect, useRef } from "react";

const coursework = [
  "Computational Mathematics",
  "Computer Fundamentals",
  "Programming A & B (Java)",
  "Discrete Structures & Advanced Discrete Structures",
  "Database Principles & Database Programming",
  "Computer Architecture and Organisation",
  "Information Security",
  "Operating Systems",
  "Web Computing & Internet Programming",
  "Software Engineering & Software Project",
  "Object Oriented Programming & Advanced OOP",
  "Mobile Computing",
];

export default function EducationSection() {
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
    <section id="education" ref={ref} className="py-20 lg:py-28 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <p className="text-teal font-semibold text-sm tracking-widest uppercase mb-3">
            Academic &amp; Professional Qualifications
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-deep">
            Education &amp; Certifications
          </h2>
          <div className="mt-4 w-20 h-1 bg-teal rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Education */}
          <div className="reveal bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center text-teal">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.636 50.636 0 00-2.658-.813A59.906 59.906 0 0112 3.493a59.903 59.903 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0112 13.489a50.702 50.702 0 017.74-3.342" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-navy-deep">Education</h3>
            </div>

            <div className="space-y-8">
              {/* CS Diploma */}
              <div className="relative pl-6 border-l-2 border-teal">
                <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-teal" />
                <span className="px-2.5 py-0.5 bg-teal/15 text-teal text-xs font-bold rounded-full uppercase tracking-wider mb-2 inline-block">
                  Final Year &bull; Graduation Pending
                </span>
                <h4 className="font-bold text-navy-deep text-lg">Diploma: Computer Science</h4>
                <p className="text-teal text-sm font-semibold">Tshwane University of Technology — Faculty of ICT</p>
                <p className="text-gray-400 text-sm mt-0.5 mb-3">2023 – 2026</p>
                <p className="text-xs text-gray-500 font-semibold mb-2 uppercase tracking-wider">Key Coursework:</p>
                <div className="flex flex-wrap gap-1.5">
                  {coursework.map((course, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium">
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* ND IT */}
              <div className="relative pl-6 border-l-2 border-gray-200">
                <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-gray-300" />
                <h4 className="font-bold text-navy-deep">ND: Information Technology</h4>
                <p className="text-teal text-sm font-medium">Tshwane University of Technology (Student No. 204900014)</p>
                <p className="text-gray-400 text-sm mt-0.5">2004 (Core modules not completed)</p>
              </div>

              {/* Matric */}
              <div className="relative pl-6 border-l-2 border-gray-200">
                <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-gray-300" />
                <h4 className="font-bold text-navy-deep">National Senior Certificate (Matric)</h4>
                <p className="text-teal text-sm font-medium">Makhosini High School</p>
                <p className="text-gray-400 text-sm mt-0.5">2003</p>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="reveal bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300" style={{ transitionDelay: '100ms' }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-teal/10 flex items-center justify-center text-teal">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-navy-deep">Certifications</h3>
            </div>

            <div className="space-y-6">
              <div className="p-5 bg-teal/5 rounded-xl border border-teal/10 hover:border-teal/30 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal/15 flex items-center justify-center text-teal flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-navy-deep text-base">CompTIA A+ Certified</h4>
                    <p className="text-teal text-sm font-semibold mt-0.5">Torque IT</p>
                    <p className="text-gray-400 text-xs mt-1">Certification ID: COMP001020277133</p>
                  </div>
                </div>
              </div>

              <div className="p-5 bg-teal/5 rounded-xl border border-teal/10 hover:border-teal/30 transition-colors">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal/15 flex items-center justify-center text-teal flex-shrink-0 mt-0.5">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-bold text-navy-deep text-base">ITIL V3 Certificate</h4>
                    <p className="text-teal text-sm font-semibold mt-0.5">Torque IT</p>
                    <p className="text-gray-400 text-xs mt-1">IT Service Management Framework</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
