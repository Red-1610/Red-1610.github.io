"use client";

import { useState } from "react";
const profileData = {
  name: "Aikantic Maitra",
  githubUsername: "Red-1610",
  leetcodeUsername: "AikanticRED616",
  codeforcesUsername: "aikantic_2980",
  hackerrankUsername: "Aikantic2980",
  githubUrl: "https://github.com/Red-1610",
  leetcodeUrl: "https://leetcode.com/u/AikanticRED616/",
  codeforcesUrl: "https://codeforces.com/profile/aikantic_2980",
  hackerrankUrl: "https://www.hackerrank.com/profile/Aikantic2980",
};

// Custom SVG Icons to avoid import dependency issues
const Icons = {
  Github: () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  ),
  Leetcode: () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.414l-9.873 9.873a1.37 1.37 0 0 0-.414.96c0 .362.146.709.406.97l6.09 6.1a1.378 1.378 0 0 0 .973.408c.361 0 .708-.145.969-.407l9.873-9.873A1.37 1.37 0 0 0 21 7.481v-.008a1.37 1.37 0 0 0-.416-.962l-6.1-6.1A1.37 1.37 0 0 0 13.483 0zm1.792 5.626L19.29 9.64l-8.43 8.429-4.015-4.016 8.43-8.427zm-9.366 9.385l2.42 2.42-3.155 3.155a1.378 1.378 0 0 1-1.95 0l-2.42-2.42a1.378 1.378 0 0 1 0-1.95l3.155-3.155-2.42-2.42 3.155-3.155a1.378 1.378 0 0 1 1.95 0l2.42 2.42a1.378 1.378 0 0 1 0 1.95L5.91 15.01z" />
    </svg>
  ),
  ExternalLink: () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  ),
  Code: () => (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  Terminal: () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  ),
  Cpu: () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <line x1="9" y1="1" x2="9" y2="4" />
      <line x1="15" y1="1" x2="15" y2="4" />
      <line x1="9" y1="20" x2="9" y2="23" />
      <line x1="15" y1="20" x2="15" y2="23" />
      <line x1="20" y1="9" x2="23" y2="9" />
      <line x1="20" y1="15" x2="23" y2="15" />
      <line x1="1" y1="9" x2="4" y2="9" />
      <line x1="1" y1="15" x2="4" y2="15" />
    </svg>
  ),
  Globe: () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  Activity: () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  )
};

export default function Home() {
  const [activeTab, setActiveTab] = useState<"skills" | "stats">("skills");

  const projects = [
    {
      title: "RedAI",
      description: "Full-stack local LLM inference platform with PyTorch and Hugging Face Transformers for CUDA/MPS acceleration.",
      tags: ["TypeScript", "PyTorch", "Transformers", "Local LLM"],
      link: "https://github.com/Red-1610/RedAI",
      proof: "Public repository",
      type: "AI Platform"
    },
    {
      title: "GPWI",
      description: "FastAPI geospatial weather interpolation engine using Gaussian Process Regression, OpenStreetMap, and GeoJSON grids.",
      tags: ["Python", "FastAPI", "Scikit-Learn", "GeoJSON"],
      link: "https://github.com/Red-1610/GPWI",
      proof: "Public repository",
      type: "Machine Learning"
    },
    {
      title: "Specguard",
      description: "AI-assisted code change impact and blast-radius engine that uses Python AST parsing and Amazon Bedrock.",
      tags: ["Python", "TypeScript", "AST", "AWS Bedrock"],
      link: "https://github.com/Red-1610/Specguard",
      proof: "Public repository",
      type: "Developer Tools"
    },
    {
      title: "LokSabha Civic AI",
      description: "News broadcast agent built around civic information workflows and automated AI-driven reporting.",
      tags: ["Python", "AI Agents", "Civic Tech"],
      link: "https://github.com/Red-1610/LokSabha-Civic-AI",
      proof: "Public repository",
      type: "Applied AI"
    },
    {
      title: "The Minimalist",
      description: "Cognitive alignment and behavioral analytics engine using Scikit-Learn, Streamlit, and Firebase.",
      tags: ["Python", "Streamlit", "Scikit-Learn", "Firebase"],
      link: "https://github.com/Red-1610/The-Minimalist",
      proof: "Public repository",
      type: "Analytics"
    },
    {
      title: "Aikantic DSA",
      description: "Growing collection of LeetCode solutions and interview-focused data structures and algorithms practice.",
      tags: ["C++", "Data Structures", "Algorithms", "LeetCode"],
      link: "https://github.com/Red-1610/Aikantic_DSA",
      proof: "Verified code history",
      type: "Competitive Coding"
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-cyan-500 selection:text-black">
      {/* Dynamic Background Accents */}
      <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-cyan-950/20 via-transparent to-transparent pointer-events-none" />
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-cyan-900/10 rounded-full blur-3xl pointer-events-none" />

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto max-w-5xl px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-black shadow-lg shadow-cyan-500/20">
              AM
            </div>
            <span className="font-semibold tracking-tight text-white">{profileData.name}</span>
          </div>
          <nav className="flex items-center gap-4">
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-zinc-400 hover:text-white transition-colors"
              title="GitHub Profile"
            >
              <Icons.Github />
            </a>
            <a
              href={profileData.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-zinc-400 hover:text-white transition-colors"
              title="Leetcode Profile"
            >
              <Icons.Leetcode />
            </a>
            <a
              href="#contact"
              className="ml-2 text-xs font-semibold px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full text-zinc-300 hover:text-white transition-all duration-300"
            >
              Say Hello
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-16 relative z-10 flex flex-col gap-20">
        {/* Hero Section */}
        <section className="flex flex-col items-start gap-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-xs text-cyan-400 font-medium tracking-wide">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            Available for exciting roles
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            Hey, I&apos;m {profileData.name}
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 leading-relaxed font-normal">
            A software developer and passionate competitive programmer. I enjoy breaking down hard algorithm challenges, designing clean UI architecture, and writing high-efficiency code.
          </p>
          <div className="flex flex-wrap items-center gap-4 mt-2 w-full sm:w-auto">
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-zinc-200 transition-all duration-300 shadow-xl shadow-white/5"
            >
              <Icons.Github />
              <span>Explore GitHub</span>
            </a>
            <a
              href={profileData.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 bg-zinc-900 text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-700 font-semibold rounded-xl transition-all duration-300"
            >
              <Icons.Leetcode />
              <span>LeetCode Rank</span>
              <Icons.ExternalLink />
            </a>
          </div>
        </section>

        {/* Dashboard Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main card with Switchable Tabs */}
          <div className="md:col-span-2 rounded-2xl border border-zinc-800/80 bg-zinc-900/30 backdrop-blur-sm overflow-hidden flex flex-col">
            <div className="flex border-b border-zinc-800/80 bg-zinc-950/40 px-4">
              <button
                onClick={() => setActiveTab("skills")}
                className={`py-4 px-4 text-sm font-semibold tracking-wide border-b-2 transition-all ${activeTab === "skills"
                  ? "border-cyan-500 text-white"
                  : "border-transparent text-zinc-400 hover:text-zinc-200"
                  }`}
              >
                Core Technologies
              </button>
              <button
                onClick={() => setActiveTab("stats")}
                className={`py-4 px-4 text-sm font-semibold tracking-wide border-b-2 transition-all ${activeTab === "stats"
                  ? "border-cyan-500 text-white"
                  : "border-transparent text-zinc-400 hover:text-zinc-200"
                  }`}
              >
                Developer Status
              </button>
            </div>

            <div className="p-8 flex-1">
              {activeTab === "skills" ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                  {[
                    { name: "Python/Data Science", level: "90%", color: "bg-cyan-500" },
                    { name: "Javascript", level: "80%", color: "bg-emerald-500" },
                    { name: "TailwindCSS v4", level: "10%", color: "bg-pink-500" },
                    { name: "Algorithms & DS", level: "90%", color: "bg-amber-500" },
                    { name: "Node.js & Backend", level: "75%", color: "bg-indigo-500" }
                  ].map((skill, idx) => (
                    <div key={idx} className="flex flex-col gap-2 p-4 rounded-xl bg-zinc-950/40 border border-zinc-800/40 hover:border-zinc-700/60 transition-all duration-300">
                      <span className="text-sm font-medium text-zinc-300">{skill.name}</span>
                      <div className="w-full bg-zinc-800 rounded-full h-1.5 mt-2">
                        <div className={`h-1.5 rounded-full ${skill.color}`} style={{ width: skill.level }} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  <div className="flex flex-wrap items-center gap-6 justify-between border-b border-zinc-800/40 pb-6">
                    <div>
                      <h4 className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">GitHub ID</h4>
                      <p className="text-white text-lg font-bold">@{profileData.githubUsername}</p>
                    </div>
                    <div>
                      <h4 className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">LeetCode User</h4>
                      <p className="text-white text-lg font-bold">@{profileData.leetcodeUsername}</p>
                    </div>
                    <div>
                      <h4 className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">Codeforces</h4>
                      <p className="text-white text-lg font-bold">@{profileData.codeforcesUsername}</p>
                    </div>
                    <div>
                      <h4 className="text-zinc-400 text-xs font-semibold uppercase tracking-wider">HackerRank</h4>
                      <p className="text-white text-lg font-bold">@{profileData.hackerrankUsername}</p>
                    </div>
                    <div className="px-4 py-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-bold">
                      Competitive Coder
                    </div>
                  </div>

                  {/* Embed Live Cards inside Status Tab */}
                  <div className="grid grid-cols-1 gap-4">
                    <img
                      src={`https://github-readme-stats.vercel.app/api?username=${profileData.githubUsername}&show_icons=true&theme=dark&bg_color=09090b&hide_border=true&title_color=06b6d4&text_color=a1a1aa`}
                      alt="GitHub Stats"
                      className="w-full rounded-xl border border-zinc-800/60"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Side Info/Stats Terminal Card */}
          <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/30 backdrop-blur-sm p-6 flex flex-col justify-between">
            <div className="flex items-center gap-2 text-zinc-500 border-b border-zinc-800/80 pb-4 mb-4">
              <Icons.Terminal />
              <span className="text-xs font-mono">console.sh</span>
              <span className="ml-auto w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="flex-1 font-mono text-xs flex flex-col gap-3 text-zinc-400">
              <p className="text-cyan-400">AikanticMaitra ~/portfolio</p>
              <p className="text-zinc-500">$ system_info --fetch</p>
              <p>📍 Location: West Bengal, India</p>
              <p>🎓 Specialization: Competitive Coding</p>
              <p>💻 Stack: TypeScript, React, Next, C++</p>
              <p className="text-purple-400 mt-2">$ list_achievements</p>
              <ul className="list-disc list-inside pl-1 flex flex-col gap-1 text-zinc-300">
                <li>Actively contributing to Open-Source</li>
                <li>Design systems & APIs focused</li>
              </ul>
            </div>
            <div className="border-t border-zinc-800/80 pt-4 mt-4 flex items-center justify-between text-xs text-zinc-500">
              <span>Status: Active</span>
              <span>v1.0.0</span>
            </div>
          </div>
        </section>

        {/* --- ADDED: LIVE CODING STATS SECTION --- */}
        <section className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <Icons.Activity />
            <h2 className="text-2xl font-bold tracking-tight text-white">Live Activity & Metrics</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* GitHub Top Languages Card */}
            <div className="p-5 rounded-2xl border border-zinc-800/80 bg-zinc-900/20 backdrop-blur-sm flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
                  <Icons.Github /> GitHub Languages
                </span>
                <a
                  href={profileData.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-zinc-500 hover:text-zinc-300 flex items-center gap-1"
                >
                  View Profile <Icons.ExternalLink />
                </a>
              </div>
              <img
                src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${profileData.githubUsername}&layout=compact&theme=dark&bg_color=09090b&hide_border=true&title_color=06b6d4&text_color=a1a1aa`}
                alt="Top Languages"
                className="w-full rounded-xl"
              />
            </div>

            {/* LeetCode Stats Card */}
            <div className="p-5 rounded-2xl border border-zinc-800/80 bg-zinc-900/20 backdrop-blur-sm flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-zinc-300 flex items-center gap-2">
                  <Icons.Leetcode /> LeetCode Progress
                </span>
                <a
                  href={profileData.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-zinc-500 hover:text-zinc-300 flex items-center gap-1"
                >
                  View Profile <Icons.ExternalLink />
                </a>
              </div>
              <img
                src={`https://leetcode-stats-six.vercel.app/api?username=${profileData.leetcodeUsername}&theme=dark`}
                alt="LeetCode Stats"
                className="w-full rounded-xl"
              />
            </div>

            {/* Codeforces Stats Card */}
            <a
              href={profileData.codeforcesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl border border-zinc-800/80 bg-zinc-900/20 backdrop-blur-sm hover:border-zinc-700/80 transition-colors group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-zinc-300">Codeforces</span>
                <span className="text-xs text-zinc-500 group-hover:text-zinc-300 flex items-center gap-1">
                  View Profile <Icons.ExternalLink />
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-zinc-800/60 bg-zinc-950/40 px-5 py-6">
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wider">Handle</p>
                  <p className="text-white text-xl font-bold mt-1">@{profileData.codeforcesUsername}</p>
                </div>
                <span className="text-cyan-400 text-sm font-semibold">CF Profile</span>
              </div>
            </a>

            {/* HackerRank Stats Card */}
            <a
              href={profileData.hackerrankUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl border border-zinc-800/80 bg-zinc-900/20 backdrop-blur-sm hover:border-zinc-700/80 transition-colors group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-zinc-300">HackerRank</span>
                <span className="text-xs text-zinc-500 group-hover:text-zinc-300 flex items-center gap-1">
                  View Profile <Icons.ExternalLink />
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-zinc-800/60 bg-zinc-950/40 px-5 py-6">
                <div>
                  <p className="text-zinc-500 text-xs uppercase tracking-wider">Username</p>
                  <p className="text-white text-xl font-bold mt-1">@{profileData.hackerrankUsername}</p>
                </div>
                <span className="text-emerald-400 text-sm font-semibold">HR Profile</span>
              </div>
            </a>
          </div>
        </section>

        {/* Projects Section */}
        <section className="flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Proof of work</span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white">Selected Projects</h2>
              <p className="text-zinc-400 text-sm mt-1">Real repositories demonstrating applied engineering, AI, and algorithms.</p>
            </div>
            <a
              href={profileData.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <span>View all projects on GitHub</span>
              <Icons.ExternalLink />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj, idx) => (
              <a
                key={idx}
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-2xl border border-zinc-800/60 bg-zinc-900/10 hover:bg-zinc-900/30 hover:border-cyan-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 border border-zinc-800 text-cyan-400">
                      {idx === 0 ? <Icons.Code /> : idx === 1 ? <Icons.Globe /> : idx === 2 ? <Icons.Terminal /> : <Icons.Cpu />}
                    </div>
                    <span className="px-2.5 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
                      {proj.proof}
                    </span>
                  </div>
                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">{proj.type}</p>
                  <h3 className="text-xl font-bold text-white mt-1 group-hover:text-cyan-400 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-zinc-400 text-sm mt-3 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-zinc-800/60">
                  <div className="flex flex-wrap gap-2">
                    {proj.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-zinc-800/80 text-zinc-300 border border-zinc-800">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs">
                    <span className="text-zinc-500">View source</span>
                    <span className="text-cyan-400 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      GitHub <Icons.ExternalLink />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Contact/Call to Action */}
        <section id="contact" className="rounded-3xl border border-zinc-800/80 bg-gradient-to-b from-zinc-900/40 to-zinc-950/20 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-50" />
          <div className="relative z-10 flex flex-col gap-3 max-w-lg">
            <h2 className="text-3xl font-extrabold tracking-tight text-white">Let&apos;s build something beautiful</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Have an opening, a freelance project, or just want to chat about algorithms? I&apos;m always open to connecting and discussing technical ideas.
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <a
              href={`mailto:aikanticmaitra2980@gmail.com`}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-zinc-200 transition-all duration-300 text-center shadow-lg"
            >
              Email Me
            </a>
            <a
              href={profileData.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-zinc-900 text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-700 font-semibold rounded-xl transition-all duration-300"
            >
              LeetCode Profile
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-12 bg-zinc-950 relative z-10">
        <div className="mx-auto max-w-5xl px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-zinc-500 text-xs">
          <p>© {new Date().getFullYear()} {profileData.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <a href={profileData.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors">GitHub</a>
            <a href={profileData.leetcodeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-zinc-300 transition-colors">LeetCode</a>
          </div>
        </div>
      </footer>
    </div>
  );
}