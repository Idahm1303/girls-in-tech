"use client";

import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-navy-deep via-navy-mid to-navy-deep overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-teal/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-teal/3 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(224,145,181,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(224,145,181,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Decorative helpdesk / tech motif - far right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:block opacity-10 animate-float">
        <svg width="200" height="280" viewBox="0 0 200 280" fill="none" className="text-teal">
          {/* Monitor */}
          <rect x="30" y="20" width="140" height="100" rx="8" stroke="currentColor" strokeWidth="2" fill="none" />
          <rect x="45" y="35" width="110" height="70" rx="4" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.05" />
          {/* Monitor stand */}
          <rect x="85" y="120" width="30" height="20" stroke="currentColor" strokeWidth="2" fill="none" />
          <rect x="65" y="140" width="70" height="6" rx="3" stroke="currentColor" strokeWidth="2" fill="none" />
          {/* Code lines / AI workflow */}
          <rect x="55" y="45" width="40" height="8" rx="2" fill="currentColor" fillOpacity="0.3" />
          <rect x="55" y="58" width="55" height="5" rx="1" fill="currentColor" fillOpacity="0.15" />
          <rect x="55" y="68" width="35" height="5" rx="1" fill="currentColor" fillOpacity="0.15" />
          <circle cx="135" cy="50" r="8" stroke="currentColor" strokeWidth="1.5" fill="currentColor" fillOpacity="0.1" />
          <path d="M132 50l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          {/* Network nodes */}
          <circle cx="40" cy="210" r="6" fill="currentColor" fillOpacity="0.3" />
          <circle cx="100" cy="230" r="6" fill="currentColor" fillOpacity="0.4" />
          <circle cx="160" cy="210" r="6" fill="currentColor" fillOpacity="0.3" />
          <line x1="45" y1="210" x2="95" y2="230" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
          <line x1="105" y1="230" x2="155" y2="210" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Photo */}
          <div className="flex-shrink-0 animate-fade-in">
            <div className="relative">
              <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-teal/30 animate-pulse-glow">
                <Image
                  src="/profile.png"
                  alt="Idah Mokwena-Maloleke"
                  width={288}
                  height={288}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              {/* Status dot */}
              <div className="absolute bottom-4 right-4 w-6 h-6 bg-green-500 rounded-full border-4 border-navy-deep" />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="animate-fade-in-up">
              <p className="text-teal font-semibold text-sm tracking-widest uppercase mb-3">
                Welcome to my portfolio
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight mb-4">
                Idah
                <br />
                <span className="text-teal">Mokwena-Maloleke</span>
              </h1>
              <p className="text-lg sm:text-xl text-teal-light font-medium mb-3 max-w-2xl">
                Computer Science Diploma Student &bull; Girls in Tech Chairperson &amp; Faculty of ICT Brand Ambassador &bull; Project Manager &amp; AI Developer
              </p>
              <p className="text-gray-400 text-base sm:text-lg mb-6">
                Project Management &nbsp;|&nbsp; AI Development &nbsp;|&nbsp; Community Leadership
              </p>
            </div>

            {/* Location & Availability */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-6 animate-fade-in-up delay-200" style={{ opacity: 0, animationFillMode: 'forwards' }}>
              <span className="flex items-center gap-2 text-gray-400 text-sm">
                <svg className="w-4 h-4 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Kirkney, Pretoria North
              </span>
              <span className="flex items-center gap-2 px-3 py-1 bg-green-500/15 text-green-400 text-sm rounded-full border border-green-500/20">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Available Immediately
              </span>
            </div>

            {/* Contact & Social Links Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8 text-sm animate-fade-in-up delay-300" style={{ opacity: 0, animationFillMode: 'forwards' }}>
              <a
                href="tel:0744679448"
                className="flex items-center gap-2 text-gray-400 hover:text-teal transition-colors"
              >
                <svg className="w-4 h-4 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                074 467 9448
              </a>
              <a
                href="mailto:mamorakane.mokwena@gmail.com"
                className="flex items-center gap-2 text-gray-400 hover:text-teal transition-colors"
              >
                <svg className="w-4 h-4 text-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                mamorakane.mokwena@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/idah-mokwena"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-teal transition-colors"
              >
                <svg className="w-4 h-4 fill-current text-teal" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
                </svg>
                LinkedIn
              </a>
              <a
                href="https://github.com/Idahm1303"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-400 hover:text-teal transition-colors"
              >
                <svg className="w-4 h-4 fill-current text-teal" viewBox="0 0 24 24">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                GitHub
              </a>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 animate-fade-in-up delay-400" style={{ opacity: 0, animationFillMode: 'forwards' }}>
              <a
                href="/Idah_Mokwena_Maloleke_CV.pdf"
                download
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-teal text-white font-bold rounded-full hover:bg-teal-light transition-all duration-300 hover:shadow-xl hover:shadow-teal/25 hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download CV
              </a>
              <a
                href="mailto:mamorakane.mokwena@gmail.com"
                className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-teal text-teal font-bold rounded-full hover:bg-teal hover:text-white transition-all duration-300 hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email Me
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-teal/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
