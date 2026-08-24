"use client";

import { useEffect, useRef } from "react";

export default function ReferencesSection() {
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
    <section id="references" ref={ref} className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <p className="text-teal font-semibold text-sm tracking-widest uppercase mb-3">
            Professional Endorsements
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-deep">
            References
          </h2>
          <div className="mt-4 w-20 h-1 bg-teal rounded-full mx-auto" />
        </div>

        <div className="max-w-2xl mx-auto text-center reveal">
          <div className="bg-gray-100 rounded-2xl p-8 lg:p-12 border border-gray-200/80 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center text-teal mx-auto mb-6">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-navy-deep mb-3">
              References Available on Request
            </h3>
            <p className="text-gray-600 text-base leading-relaxed mb-6">
              Full professional and academic references from previous employers, supervisors, and academic advisors are available upon request.
            </p>
            <a
              href="mailto:mamorakane.mokwena@gmail.com?subject=Reference%20Request%20-%20Idah%20Mokwena-Maloleke"
              className="inline-flex items-center gap-2 px-6 py-3 bg-navy-deep text-white font-semibold text-sm rounded-full hover:bg-navy-light transition-colors shadow-sm"
            >
              <svg className="w-4 h-4 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
              Request Reference List
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
