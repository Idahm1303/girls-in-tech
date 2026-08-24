export default function Footer() {
  return (
    <footer id="contact" className="relative bg-gradient-to-br from-navy-deep via-navy-mid to-navy-deep text-white overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-teal/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        {/* Main CTA */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-teal font-semibold text-sm tracking-widest uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Let&apos;s Connect
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            I&apos;m open to Software Engineering, AI Development, Project Management, and IT leadership opportunities.
            Feel free to reach out for collaborations or to discuss how I can contribute to your team.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="/Idah_Mokwena_Maloleke_CV.pdf"
              download
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-teal text-navy-deep font-bold rounded-full hover:bg-teal-light transition-all duration-300 hover:shadow-xl hover:shadow-teal/25 hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Full CV
            </a>
            <a
              href="mailto:mamorakane.mokwena@gmail.com"
              className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-teal text-teal font-bold rounded-full hover:bg-teal hover:text-navy-deep transition-all duration-300 hover:-translate-y-0.5"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Send a Message
            </a>
          </div>
        </div>

        {/* Contact Details & Social Links Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto mb-16">
          <div className="text-center group">
            <div className="w-14 h-14 rounded-2xl bg-teal/10 flex items-center justify-center text-teal mx-auto mb-4 group-hover:bg-teal group-hover:text-white transition-all duration-300">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
              </svg>
            </div>
            <p className="text-gray-400 text-sm mb-1">Email</p>
            <a href="mailto:mamorakane.mokwena@gmail.com" className="text-white hover:text-teal transition-colors text-xs sm:text-sm font-medium break-all">
              mamorakane.mokwena@gmail.com
            </a>
          </div>

          <div className="text-center group">
            <div className="w-14 h-14 rounded-2xl bg-teal/10 flex items-center justify-center text-teal mx-auto mb-4 group-hover:bg-teal group-hover:text-white transition-all duration-300">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
            </div>
            <p className="text-gray-400 text-sm mb-1">Phone</p>
            <a href="tel:0744679448" className="text-white hover:text-teal transition-colors text-sm font-medium">
              074 467 9448
            </a>
          </div>

          <div className="text-center group">
            <div className="w-14 h-14 rounded-2xl bg-teal/10 flex items-center justify-center text-teal mx-auto mb-4 group-hover:bg-teal group-hover:text-white transition-all duration-300">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.74a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z" />
              </svg>
            </div>
            <p className="text-gray-400 text-sm mb-1">LinkedIn</p>
            <a href="https://linkedin.com/in/idah-mokwena" target="_blank" rel="noopener noreferrer" className="text-white hover:text-teal transition-colors text-sm font-medium">
              linkedin.com/in/idah-mokwena
            </a>
          </div>

          <div className="text-center group">
            <div className="w-14 h-14 rounded-2xl bg-teal/10 flex items-center justify-center text-teal mx-auto mb-4 group-hover:bg-teal group-hover:text-white transition-all duration-300">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
            </div>
            <p className="text-gray-400 text-sm mb-1">GitHub</p>
            <a href="https://github.com/Idahm1303" target="_blank" rel="noopener noreferrer" className="text-white hover:text-teal transition-colors text-sm font-medium">
              github.com/Idahm1303
            </a>
          </div>
        </div>

        {/* Divider + Copyright */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Idah Mokwena-Maloleke. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
