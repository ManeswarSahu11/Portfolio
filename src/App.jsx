import React, { useEffect, useState } from "react";

// Single-file React component for a professional portfolio
// Requirements: Tailwind CSS configured in the project (dark mode: 'class')
// Usage: paste this file as src/App.jsx (or similar) and update personal links & resume path

export default function Portfolio() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark" || false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch { }
  }, [dark]);

  const projects = [
    {
      title: "Automated Indoor Garden",
      tech: "VHDL · Arduino · Embedded Software",
      desc:
        "Designed an automated indoor garden with VHDL control logic and Arduino-based sensor stack; included a software layer for monitoring and control.",
      link: "https://drive.google.com/file/d/18EjcTvYwd1eTd8KMCD2tNWTsPiQnVTWg/view?usp=drivesdk",
    },
    {
      title: "Prosthetic Hand (Major Project)",
      tech: "Python · Machine Learning · Embedded Systems",
      desc:
        "Developed a bionic hand combining signal processing and ML-based intent detection with hardware actuation and control software.",
      link: "https://docs.google.com/document/d/1s3qQX3hJGmvpVPVG73dT5FYlgp_McxHHn9XvcEtuBWQ/edit?usp=sharing",
    },
  ];

  const skills = [
    "Python",
    "C++",
    "Data Structures & Algorithms",
    "Machine Learning",
    "SQL",
    "HTML & CSS",
    "Figma",
    "AutoCAD",
    "Fusion 360",
    "Embedded C / Arduino",
    "VHDL",
  ];

  return (
    <div className="min-h-screen bg-blue-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-300">
      <header className="max-w-5xl mx-auto p-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Maneswar Sahu</h1>
          <p className="text-sm opacity-80">Aspiring Software Engineer · Final Year B.Tech, Electrical Engineering (IIT Goa)</p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/resume.pdf"
            className="hidden sm:inline-block px-4 py-2 border rounded-md text-sm hover:shadow-sm"
            download
          >
            View Resume
          </a>

          <button
            onClick={() => setDark((d) => !d)}
            aria-label="Toggle dark mode"
            className="p-2 rounded-md border"
          >
            {dark ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            )}
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 pb-20">
        {/* HERO */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-sm mb-8">
          <div className="md:flex md:items-center gap-8">
            <div className="flex-1">
              <h2 className="text-3xl font-bold">Hi, I’m Maneswar Sahu👋</h2>
              <p className="mt-3 text-gray-700 dark:text-gray-300">
                I’m a final-year Electrical Engineering student at IIT Goa with a strong interest in software engineering. I build
                efficient software solutions, enjoy solving algorithmic problems, and work on projects that connect hardware
                with intelligent software.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#about" className="px-4 py-2 rounded-md border text-sm">About</a>
                <a href="#projects" className="px-4 py-2 rounded-md border text-sm">Projects</a>
                <a href="#contact" className="px-4 py-2 rounded-md border text-sm">Contact</a>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT + SKILLS */}
        <section id="about" className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold">About Me</h3>
            <p className="mt-3 text-gray-700 dark:text-gray-300">
              I’m a final-year Electrical Engineering student at IIT Goa with a deep interest in software engineering.
              While my academic foundation is in electronics and communication systems, I have gained strong experience in
              programming, data analysis, and software-based projects. I enjoy solving problems through code,
              building efficient systems, and working on projects that blend hardware with intelligent software.
            </p>

            <div className="mt-4 space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <div><strong>Location:</strong> IIT Goa </div>
              <div><strong>Email:</strong> <a href="mailto:maneswar.sahu.22024@iitgoa.ac.in" className="underline">maneswar.sahu.22042@iitgoa.ac.in</a></div>
              <div><strong>Phone:</strong> +91 8790325698</div>
            </div>
          </div>

          <aside className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
            <h4 className="text-md font-semibold">Skills</h4>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {skills.map((s) => (
                <div key={s} className="px-3 py-2 border rounded-md">{s}</div>
              ))}
            </div>
          </aside>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="mb-8">
          <h3 className="text-xl font-semibold mb-4">Projects</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <article key={p.title} className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm hover:translate-y-1 transition-transform">
                <h4 className="font-semibold">{p.title}</h4>
                <p className="text-xs opacity-80 mt-1">{p.tech}</p>
                <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">{p.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <a href={p.link} className="text-sm underline">View</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE & EDUCATION */}
        <section className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Experience</h3>
            <ul className="mt-3 space-y-3 text-sm text-gray-700 dark:text-gray-300">
              <li>
                <div className="font-medium">Research & Project Work</div>
                <div className="font-medium">Replicating "ThingSpeak" (IoT-based Website)</div>
                <div className="opacity-80 text-xs">IIT Goa — Ongoing</div>
                <div className="mt-1">Building an IoT-based website using Arduino & ESP8266, integrating WiFi module connections and front-end design.</div>
              </li>
              <li>
                <div className="font-medium">Direction of Arrival Estimation under Non-Gaussian Interferences</div>
                <div className="opacity-80 text-xs">IIT Goa — Jul 2025 – Present</div>
                <div className="mt-1">Analyzing algorithms under non-Gaussian interference and co-developing a learning-based DOA estimation strategy with research paper drafting.</div>
              </li>
              <li>
                <div className="font-medium">Accenture - Job Simulation / Certification</div>
                <div className="opacity-80 text-xs">Coursework</div>
                <div className="mt-1">Completed a data-visualization and simulation module (project-focused).</div>
              </li>
            </ul>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Education</h3>
            <div className="mt-3 text-sm text-gray-700 dark:text-gray-300">
              <div className="font-medium">Indian Institute of Technology, Goa</div>
              <div className="opacity-80 text-xs">B.Tech — Electrical Engineering (2022 — Present)</div>
              <div className="mt-2"><strong>CGPA:</strong> 6.51 / 10</div>
              <div className="mt-3">
                <div><strong>Schooling:</strong> Sri Chaitanya (X & XII)</div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold">Contact Me</h3>
          <p className="mt-2 text-sm text-gray-700 dark:text-gray-300">Interested in collaborating or hiring? Send a message and I’ll get back.</p>

          <form action="mailto:maneswar.sahu.22024@iitgoa.ac.in" method="POST" encType="text/plain" className="mt-4 grid md:grid-cols-2 gap-4">
            <input name="Name" placeholder="Your name" className="px-3 py-2 border rounded-md w-full bg-transparent" />
            <input name="Email" placeholder="Your email" className="px-3 py-2 border rounded-md w-full bg-transparent" />
            <textarea name="Message" placeholder="Message" rows={4} className="px-3 py-2 border rounded-md w-full md:col-span-2 bg-transparent" />
            <div className="md:col-span-2 text-right">
              <button type="submit" className="px-4 py-2 rounded-md bg-blue-600 text-white">Send</button>
            </div>
          </form>

          <div className="mt-6 text-sm text-gray-600 dark:text-gray-300">
            <div><strong>Email:</strong> <a href="mailto:maneswar.sahu.22024@iitgoa.ac.in" className="underline">maneswar.sahu.22024@iitgoa.ac.in</a></div>
            <div className="mt-1"><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/maneswarsahu1011/" target="_blank" rel="noreferrer" className="underline">linkedin</a></div>
            <div className="mt-1"><strong>LeetCode:</strong> <a href="https://share.google/WTew09ZnSA8Nxa5Xz" target="_blank" rel="noreferrer" className="underline">leetcode</a></div>
            <div className="mt-1"><strong>GitHub:</strong> <a href="https://github.com/ManeswarSahu11" target="_blank" rel="noreferrer" className="underline">github</a></div>
          </div>
        </section>

        <footer className="mt-12 text-center text-sm text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} Maneswar Sahu — Portfolio
        </footer>
      </main>
    </div>
  );
}
