import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { HeroIllustration } from "../components/Illustrations";
import { Link } from "react-router-dom";

const Hero = () => (
  <section className="pt-40 pb-24 md:pt-56 md:pb-40 overflow-hidden">
    <div className="content-max-width">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-4 mb-8">
              <span className="h-px w-8 bg-brand-ink" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted">Established MMXXIV</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif leading-[0.95] mb-10">
              The architecture <br />
              of financial <br />
              <span className="italic">prestige.</span>
            </h1>
            <p className="text-xl md:text-2xl font-serif italic text-brand-muted max-w-xl mb-12 leading-relaxed">
              dznn is a foundational ledger system designed for institutions that demand absolute precision and aesthetic integrity.
            </p>
            <div className="flex items-center gap-10">
              <Link to="/documentation" className="group flex items-center gap-3 text-sm font-semibold uppercase tracking-widest border-b border-brand-ink pb-1">
                Begin Integration <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/architecture" className="text-sm font-semibold uppercase tracking-widest text-brand-muted hover:text-brand-ink transition-colors">
                View Spec
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="lg:col-span-5 relative h-[600px]">
          <HeroIllustration />
          <div className="absolute -right-4 top-1/2 -translate-y-1/2 vertical-text">
            Institutional Grade Systems
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Thesis = () => (
  <section className="py-48 border-y border-brand-border bg-white/40">
    <div className="content-max-width">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-4">
          <h2 className="text-4xl font-serif leading-tight">A return to <br />first principles.</h2>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <p className="text-2xl font-serif text-brand-ink leading-relaxed mb-8">
            Modern financial infrastructure is often a patchwork of legacy assumptions. We believe the ledger should be as elegant as the capital it tracks.
          </p>
          <p className="text-lg text-brand-muted leading-relaxed max-w-2xl">
            dznn was conceived not as a tool, but as a standard. By unifying settlement, compliance, and audit into a single immutable stream, we eliminate the friction of reconciliation and the risk of ambiguity.
          </p>
        </div>
      </div>
    </div>
  </section>
);

const Metric = () => (
  <section className="py-64 bg-brand-ink text-brand-bg overflow-hidden relative">
    <div className="absolute inset-0 opacity-10 pointer-events-none">
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid-dark" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid-dark)" />
      </svg>
    </div>
    <div className="content-max-width relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
      >
        <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-brand-bg/40 block mb-12">System Performance</span>
        <div className="text-[12vw] font-serif leading-none italic mb-12">10ms</div>
        <p className="text-xl font-serif text-brand-bg/60 max-w-xl mx-auto">
          P99 latency across global nodes, ensuring that your institutional ledger is as fast as the markets it serves.
        </p>
      </motion.div>
    </div>
  </section>
);

const Pillars = () => (
  <section className="py-48 bg-brand-bg">
    <div className="content-max-width">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-24">
        {[
          {
            title: "Absolute Precision",
            desc: "Every transaction is formally verified against a mathematical proof of correctness, eliminating the possibility of state corruption."
          },
          {
            title: "Aesthetic Integrity",
            desc: "We believe that the design of a system is a proxy for its reliability. Our interface and API are crafted with obsessive care."
          },
          {
            title: "Sovereign Control",
            desc: "Deploy dznn across your own infrastructure while maintaining global connectivity through our unified settlement protocol."
          }
        ].map((pillar, i) => (
          <div key={i} className="group">
            <div className="text-[10px] uppercase tracking-widest font-bold text-brand-muted mb-8">Pillar 0{i+1}</div>
            <h3 className="text-3xl font-serif mb-6 group-hover:italic transition-all">{pillar.title}</h3>
            <p className="text-brand-muted leading-relaxed">{pillar.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Quote = () => (
  <section className="py-64 bg-white border-y border-brand-border">
    <div className="content-max-width text-center">
      <motion.blockquote
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-4xl mx-auto"
      >
        <p className="text-4xl md:text-5xl font-serif leading-tight italic text-brand-ink mb-12">
          "The ledger is the ultimate source of truth. It should be as immutable as the laws of physics and as clear as a diamond."
        </p>
        <footer className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted">
          — The dznn Manifesto
        </footer>
      </motion.blockquote>
    </div>
  </section>
);

const Process = () => (
  <section className="py-48 bg-brand-bg overflow-hidden">
    <div className="content-max-width">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        <div className="lg:col-span-4">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted block mb-6">The Lifecycle</span>
          <h2 className="text-5xl font-serif mb-8 leading-tight">From Intent <br />to <span className="italic">Settlement.</span></h2>
          <p className="text-brand-muted leading-relaxed">
            Our event-sourcing engine ensures that every transaction follows a rigorous, non-linear path to finality.
          </p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <div className="space-y-24">
            {[
              { step: "01", title: "Intent Capture", desc: "The system records the cryptographic intent of the transaction, creating an immutable event in the staging ledger." },
              { step: "02", title: "Formal Verification", desc: "The event is passed through our verification engine, checking against jurisdiction-specific compliance rules." },
              { step: "03", title: "Atomic Commit", desc: "Upon verification, the event is committed to the global ledger, triggering instantaneous settlement across all nodes." }
            ].map((item, i) => (
              <div key={i} className="flex gap-12 items-start">
                <div className="text-xs font-mono text-brand-muted pt-2">{item.step}</div>
                <div>
                  <h4 className="text-2xl font-serif mb-4 italic">{item.title}</h4>
                  <p className="text-brand-muted leading-relaxed max-w-md">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Security = () => (
  <section className="py-48 bg-brand-ink text-brand-bg relative overflow-hidden">
    <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-bg/5 hidden lg:block" />
    <div className="content-max-width relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        <div className="lg:col-span-5">
          <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-brand-bg/40 block mb-6">Security Baseline</span>
          <h2 className="text-5xl font-serif mb-10 leading-tight">Hardware-Level <br /><span className="italic">Isolation.</span></h2>
          <p className="text-brand-bg/60 leading-relaxed mb-12 font-serif text-lg">
            dznn does not rely on software-only security. Our core operations are executed within Secure Enclaves, ensuring that private keys and sensitive logic are physically isolated from the host operating system.
          </p>
          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="w-1 h-1 rounded-full bg-brand-bg/40 mt-2" />
              <p className="text-sm text-brand-bg/40">Encrypted memory regions for all ledger operations.</p>
            </div>
            <div className="flex gap-6 items-start">
              <div className="w-1 h-1 rounded-full bg-brand-bg/40 mt-2" />
              <p className="text-sm text-brand-bg/40">Hardware-backed random number generation for all cryptographic salts.</p>
            </div>
            <div className="flex gap-6 items-start">
              <div className="w-1 h-1 rounded-full bg-brand-bg/40 mt-2" />
              <p className="text-sm text-brand-bg/40">Physical tamper-detection across all primary node clusters.</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <div className="aspect-square border border-white/10 flex items-center justify-center relative">
            <div className="absolute inset-0 opacity-20">
              <svg width="100%" height="100%" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="200" cy="200" r="150" stroke="white" strokeWidth="0.5" strokeDasharray="10 10" />
                <circle cx="200" cy="200" r="100" stroke="white" strokeWidth="0.5" />
                <rect x="150" y="150" width="100" height="100" stroke="white" strokeWidth="1" />
              </svg>
            </div>
            <div className="text-[10px] uppercase tracking-[0.5em] font-bold text-brand-bg/40">Enclave_Active</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const GlobalReach = () => (
  <section className="py-48 border-t border-brand-border overflow-hidden bg-white">
    <div className="content-max-width">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-5">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted block mb-6">Global Presence</span>
          <h2 className="text-5xl font-serif mb-8 leading-tight">A standard without <br /><span className="italic">borders.</span></h2>
          <p className="text-lg text-brand-muted leading-relaxed mb-10">
            Capital knows no geography, and neither does dznn. Our systems are deployed across 14 sovereign jurisdictions, providing a unified settlement layer for the world's most ambitious institutions.
          </p>
          <div className="flex gap-16">
            <div>
              <div className="text-2xl font-serif mb-1 italic">14</div>
              <div className="text-[10px] uppercase tracking-widest text-brand-muted">Jurisdictions</div>
            </div>
            <div>
              <div className="text-2xl font-serif mb-1 italic">24/7</div>
              <div className="text-[10px] uppercase tracking-widest text-brand-muted">Availability</div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 relative">
          <div className="aspect-video bg-brand-border/10 rounded-2xl border border-brand-border flex items-center justify-center overflow-hidden relative">
            <svg width="100%" height="100%" viewBox="0 0 800 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="opacity-20">
              <defs>
                <pattern id="grid-home" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-brand-ink" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-home)" />
              <motion.circle 
                cx="400" cy="200" r="150" 
                stroke="currentColor" strokeWidth="0.5" 
                className="text-brand-ink"
                animate={{ r: [150, 160, 150] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.circle 
                cx="400" cy="200" r="100" 
                stroke="currentColor" strokeWidth="0.5" 
                className="text-brand-ink"
                animate={{ r: [100, 90, 100] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <path d="M 0 200 L 800 200 M 400 0 L 400 400" stroke="currentColor" strokeWidth="0.5" className="text-brand-ink opacity-40" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-[10px] uppercase tracking-[0.5em] font-bold text-brand-ink/40">Unified Settlement Layer</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const History = () => (
  <section className="py-48 bg-brand-bg border-y border-brand-border">
    <div className="content-max-width">
      <div className="text-center mb-32">
        <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-brand-muted block mb-6">The Lineage</span>
        <h2 className="text-5xl font-serif italic">A Timeline of Integrity.</h2>
      </div>
      <div className="relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-brand-border hidden md:block" />
        <div className="space-y-32">
          {[
            { year: "2020", title: "The Genesis Event", desc: "Foundational research into formally verified ledger systems begins in Zurich.", side: "left" },
            { year: "2022", title: "Protocol Alpha", desc: "First cross-border atomic settlement successfully executed between three major central banks.", side: "right" },
            { year: "2024", title: "dznn Systems Inc.", desc: "The protocol is commercialized as dznn, establishing the new standard for institutional finance.", side: "left" }
          ].map((item, i) => (
            <div key={i} className={`flex flex-col md:flex-row items-center gap-12 ${item.side === 'right' ? 'md:flex-row-reverse' : ''}`}>
              <div className="md:w-1/2 text-center md:text-left px-12">
                <div className="text-3xl font-serif mb-4 italic">{item.year}</div>
                <h4 className="text-xl font-serif mb-4">{item.title}</h4>
                <p className="text-brand-muted text-sm leading-relaxed">{item.desc}</p>
              </div>
              <div className="relative z-10 w-4 h-4 rounded-full bg-brand-ink border-4 border-brand-bg hidden md:block" />
              <div className="md:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Journal = () => (
  <section className="py-48 bg-white/50">
    <div className="content-max-width">
      <div className="mb-20">
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted block mb-4">The Journal</span>
        <h2 className="text-5xl font-serif italic">Perspectives on <br />Capital.</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          {
            date: 'Autumn 2024',
            title: 'The End of Reconciliation',
            desc: 'How atomic settlement is redefining the role of the back office in modern banking.'
          },
          {
            date: 'Summer 2024',
            title: 'Sovereign Ledgers',
            desc: 'The rise of programmable compliance in cross-border trade finance.'
          },
          {
            date: 'Spring 2024',
            title: 'Aesthetic Integrity',
            desc: 'Why the design of financial systems is a proxy for their reliability.'
          }
        ].map((post, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -8 }}
            className="group cursor-pointer"
          >
            <div className="text-[10px] uppercase tracking-widest font-bold text-brand-muted mb-6">{post.date}</div>
            <h3 className="text-2xl font-serif mb-4 group-hover:italic transition-all">{post.title}</h3>
            <p className="text-sm text-brand-muted leading-relaxed mb-8">{post.desc}</p>
            <div className="h-px w-0 bg-brand-ink group-hover:w-full transition-all duration-500" />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const NetworkNodes = () => (
  <section className="py-64 bg-brand-bg border-t border-brand-border overflow-hidden">
    <div className="content-max-width">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        <div className="lg:col-span-4">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted block mb-6">Active Network</span>
          <h2 className="text-5xl font-serif mb-8 leading-tight">Global Node <br /><span className="italic">Distribution.</span></h2>
          <p className="text-brand-muted leading-relaxed">
            The dznn network is a decentralized mesh of institutional nodes, each maintaining a perfect copy of the global state.
          </p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <div className="h-[600px] overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-b from-brand-bg via-transparent to-brand-bg z-10 pointer-events-none" />
            <motion.div 
              animate={{ y: [0, -1000] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="space-y-4 font-mono text-[10px] text-brand-muted/40 uppercase tracking-widest"
            >
              {Array.from({ length: 50 }).map((_, i) => (
                <div key={i} className="flex justify-between border-b border-brand-border pb-2">
                  <span>NODE_ID_0x{Math.random().toString(16).slice(2, 8)}</span>
                  <span>ZURICH_CLUSTER_0{Math.floor(Math.random() * 9)}</span>
                  <span>LATENCY_2ms</span>
                  <span>STATUS_ACTIVE</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Home = () => {
  return (
    <>
      <Hero />
      <Thesis />
      <Metric />
      <Pillars />
      <Quote />
      <Process />
      <Security />
      <GlobalReach />
      <History />
      <Journal />
      <NetworkNodes />
    </>
  );
};

export default Home;
