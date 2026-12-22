// Bespoke mini interface previews crafted for each of Parth's 5 projects.
// Each preview renders an authentic product snapshot inside the browser frame.

export default function ProjectArtwork({ projectId }) {
  switch (projectId) {
    case 'blogsphere':
      return (
        <div className="w-full h-full bg-[#15121d] text-fg p-4 sm:p-5 flex flex-col justify-between select-none overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-violet text-ink font-display font-black text-xs flex items-center justify-center">
                B
              </span>
              <span className="font-display font-bold text-sm">BlogSphere</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px]">
              <span className="px-2 py-0.5 rounded bg-white/10 text-fg-dim">Feed</span>
              <span className="px-2 py-0.5 rounded bg-violet text-ink font-bold">+ Write Post</span>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3 my-auto py-3">
            <div className="col-span-7 rounded-xl bg-[#201c2b] border border-white/10 p-3.5">
              <span className="inline-block px-2 py-0.5 rounded bg-violet/20 text-violet font-mono text-[9.5px] mb-2">
                JWT · MONGOOSE
              </span>
              <p className="font-display font-extrabold text-sm sm:text-base leading-snug">
                Designing Clean REST APIs for Multi-Author Blogs
              </p>
              <div className="mt-2.5 space-y-1.5">
                <div className="h-1.5 w-full rounded bg-white/15" />
                <div className="h-1.5 w-5/6 rounded bg-white/10" />
                <div className="h-1.5 w-2/3 rounded bg-white/10" />
              </div>
              <div className="mt-3 flex items-center gap-2 font-mono text-[9.5px] text-fg-dim">
                <span className="w-4 h-4 rounded-full bg-mint/80" />
                <span>parth · 6 min read</span>
              </div>
            </div>

            <div className="col-span-5 flex flex-col gap-2.5">
              <div className="flex-1 rounded-xl bg-[#201c2b] border border-white/10 p-3">
                <p className="font-mono text-[9.5px] text-mint">POST /api/articles</p>
                <p className="font-display font-bold text-xs mt-1">201 Created</p>
                <div className="mt-2 h-1.5 w-3/4 rounded bg-mint/40" />
              </div>
              <div className="flex-1 rounded-xl bg-sun/15 border border-sun/40 p-3">
                <p className="font-mono text-[9.5px] text-sun">AUTH MIDDLEWARE</p>
                <p className="font-display font-bold text-xs mt-1 text-cream">Bearer verified ✓</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[9.5px] text-fg-dim border-t border-white/10 pt-2">
            <span>MongoDB · Express · React · Node</span>
            <span className="text-mint">● CRUD ready</span>
          </div>
        </div>
      );

    case 'workora':
      return (
        <div className="w-full h-full bg-[#f8f4ea] text-ink p-4 sm:p-5 flex flex-col justify-between select-none overflow-hidden">
          <div className="flex items-center justify-between border-b-2 border-ink/15 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-sun border-2 border-ink font-display font-black text-xs flex items-center justify-center">
                W
              </span>
              <span className="font-display font-black text-sm">Workora</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="px-2 py-0.5 rounded-full bg-white border border-ink/30 font-mono text-[9.5px]">
                Remote
              </span>
              <span className="px-2 py-0.5 rounded-full bg-ink text-cream font-mono text-[9.5px]">
                Full Stack
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 my-3 px-3 py-2 rounded-lg bg-white border-2 border-ink shadow-[0_3px_0_#0f0e13]">
            <span className="font-mono text-[10.5px] text-ink/50 flex-1 truncate">
              search &quot;React Developer&quot; · Filter by role...
            </span>
            <span className="px-2 py-0.5 rounded bg-hot text-ink font-mono text-[9.5px] font-bold">
              Find
            </span>
          </div>

          <div className="space-y-2 my-auto">
            {[
              { role: 'Frontend Developer (React)', meta: 'Full-Time · Remote', tag: 'Apply', bg: '#6fe3c1' },
              { role: 'MERN Stack Engineer', meta: 'Node · MongoDB · REST', tag: 'Saved', bg: '#ffcf3d' },
              { role: 'Junior Web Developer', meta: 'Tailwind · Git · APIs', tag: 'New', bg: '#8fb1ff' },
            ].map((job) => (
              <div
                key={job.role}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white border border-ink/25"
              >
                <div className="min-w-0">
                  <p className="font-display font-bold text-xs truncate">{job.role}</p>
                  <p className="font-mono text-[9.5px] text-ink/60">{job.meta}</p>
                </div>
                <span
                  className="px-2 py-0.5 rounded font-mono text-[9.5px] font-bold border border-ink shrink-0"
                  style={{ backgroundColor: job.bg }}
                >
                  {job.tag}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between font-mono text-[9.5px] text-ink/60 pt-2">
            <span>Candidate &amp; Recruiter Flows</span>
            <span>MERN Stack</span>
          </div>
        </div>
      );

    case 'ginnie-makeovers':
      return (
        <div className="w-full h-full bg-[#24161a] text-[#fff6ee] p-4 sm:p-5 flex flex-col justify-between select-none overflow-hidden relative">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <span className="font-serif italic text-lg text-[#ffd2be] tracking-wide">
              Ginnie Makeovers
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-mint text-ink font-mono text-[9.5px] font-bold">
              ● LIVE SITE
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-auto py-2 items-center">
            <div className="col-span-7">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#ffd2be]/80">
                bridal &amp; studio beauty
              </p>
              <p className="font-serif italic text-2xl sm:text-3xl leading-[1.05] mt-1.5 text-[#fff6ee]">
                Timeless looks, crafted for your day.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <span className="px-2.5 py-1 rounded-full bg-[#ffd2be] text-[#24161a] font-mono text-[9.5px] font-bold">
                  Book Session
                </span>
                <span className="px-2.5 py-1 rounded-full border border-[#ffd2be]/50 text-[#ffd2be] font-mono text-[9.5px]">
                  Services
                </span>
              </div>
            </div>

            <div className="col-span-5 space-y-2">
              <div className="aspect-[4/3] rounded-t-full rounded-b-xl bg-gradient-to-br from-[#ff8cc6]/45 via-[#ffbe98]/40 to-[#3a2029] border border-[#ffd2be]/40 flex flex-col items-center justify-end p-2.5">
                <span className="font-mono text-[9px] text-[#fff6ee]/90 uppercase tracking-widest">
                  Lookbook
                </span>
              </div>
              <div className="flex justify-between px-1 font-mono text-[9px] text-[#ffd2be]/75">
                <span>Bridal</span>
                <span>Party</span>
                <span>Studio</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[9.5px] text-[#ffd2be]/65 border-t border-white/10 pt-2">
            <span>GSAP Scroll Choreography</span>
            <span>Mobile-first responsive</span>
          </div>
        </div>
      );

    case 'weather-app':
      return (
        <div className="w-full h-full bg-[#10203d] text-white p-4 sm:p-5 flex flex-col justify-between select-none overflow-hidden">
          <div className="flex items-center justify-between gap-2">
            <div className="px-3 py-1 rounded-full bg-white/10 border border-white/20 font-mono text-[10px] flex-1 max-w-[200px]">
              Search city… <span className="text-azure">New Delhi</span>
            </div>
            <span className="font-mono text-[9.5px] text-mint">REST API · 200</span>
          </div>

          <div className="grid grid-cols-12 gap-3 items-center my-auto py-2">
            <div className="col-span-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-sun border-2 border-ink flex items-center justify-center shadow-[0_4px_0_#0f0e13]">
                  <svg viewBox="0 0 24 24" className="w-7 h-7 text-ink" fill="currentColor">
                    <circle cx="12" cy="12" r="5" />
                    <path d="M12 1v3M12 20v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1 12h3M20 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <p className="font-display font-black text-3xl sm:text-4xl leading-none">28°C</p>
                  <p className="font-mono text-[10px] text-azure mt-0.5">Clear Skies</p>
                </div>
              </div>
              <p className="font-mono text-[10px] text-white/60 mt-3">
                Feels like 29° · UV Index Moderate
              </p>
            </div>

            <div className="col-span-6 grid grid-cols-2 gap-2">
              {[
                { k: 'Humidity', v: '46%' },
                { k: 'Wind', v: '11 km/h' },
                { k: 'Pressure', v: '1014 hPa' },
                { k: 'Visibility', v: '9 km' },
              ].map((m) => (
                <div key={m.k} className="rounded-lg bg-white/10 border border-white/15 p-2">
                  <p className="font-mono text-[9px] text-white/60">{m.k}</p>
                  <p className="font-display font-bold text-xs mt-0.5">{m.v}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-5 gap-1.5 border-t border-white/10 pt-2.5 text-center font-mono text-[9.5px]">
            {[
              ['12 PM', '28°'],
              ['3 PM', '31°'],
              ['6 PM', '27°'],
              ['9 PM', '23°'],
              ['12 AM', '20°'],
            ].map(([t, d]) => (
              <div key={t} className="rounded bg-white/5 py-1">
                <span className="block text-white/55 text-[8.5px]">{t}</span>
                <span className="font-bold text-sun">{d}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'ecommerce-login':
    default:
      return (
        <div className="w-full h-full bg-[#1a1423] text-fg p-4 sm:p-5 flex flex-col justify-between select-none overflow-hidden">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-display font-extrabold text-sm">
              Cart<span className="text-rose">Auth</span>
            </span>
            <div className="flex items-center gap-2 font-mono text-[10px]">
              <span className="px-2 py-0.5 rounded bg-white/10">Bag (2)</span>
              <span className="px-2 py-0.5 rounded bg-rose text-ink font-bold">Signed In</span>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-3 my-auto py-2">
            {/* Mini Auth card */}
            <div className="col-span-5 rounded-xl bg-cream text-ink p-3 border-2 border-ink shadow-[0_4px_0_#0f0e13]">
              <p className="font-display font-black text-xs mb-2">Welcome back</p>
              <div className="space-y-1.5">
                <div className="h-5 rounded bg-black/5 border border-ink/25 px-1.5 flex items-center font-mono text-[8.5px] text-ink/55">
                  user@mail.com
                </div>
                <div className="h-5 rounded bg-black/5 border border-ink/25 px-1.5 flex items-center font-mono text-[8.5px] text-ink/55">
                  ••••••••••
                </div>
                <div className="h-6 rounded bg-hot border border-ink flex items-center justify-center font-mono text-[9px] font-bold text-ink mt-1">
                  Sign In →
                </div>
              </div>
              <p className="font-mono text-[8px] text-ink/55 mt-1.5">JWT Protected Route</p>
            </div>

            {/* Mini Storefront grid */}
            <div className="col-span-7 grid grid-cols-2 gap-2">
              {[
                { name: 'Desk Lamp', price: '$48', c: '#ffcf3d' },
                { name: 'Keycap Set', price: '$62', c: '#a990ff' },
                { name: 'Grid Pad', price: '$24', c: '#6fe3c1' },
                { name: 'USB Cable', price: '$19', c: '#ff8cc6' },
              ].map((item) => (
                <div key={item.name} className="rounded-lg bg-white/10 border border-white/15 p-2 flex flex-col justify-between">
                  <div className="h-6 rounded mb-1.5" style={{ backgroundColor: item.c, opacity: 0.85 }} />
                  <p className="font-display font-bold text-[10.5px] leading-tight">{item.name}</p>
                  <div className="flex items-center justify-between mt-1 font-mono text-[9px]">
                    <span className="text-mint">{item.price}</span>
                    <span className="px-1.5 rounded bg-white/15">+ Add</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[9.5px] text-fg-dim border-t border-white/10 pt-2">
            <span>Validation · Cart State · Protected Views</span>
            <span className="text-rose">Auth Flow</span>
          </div>
        </div>
      );
  }
}
