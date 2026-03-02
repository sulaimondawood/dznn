import { ArchitectureIllustration } from "../components/Illustrations";

const Architecture = () => (
  <div className="pt-40 pb-24">
    <div className="content-max-width">
      <div className="mb-24">
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted block mb-6">
          System Architecture
        </span>
        <h1 className="text-6xl md:text-7xl font-serif mb-10 leading-tight">
          Designed for <br />
          <span className="italic text-brand-ink/80">Perpetuity.</span>
        </h1>
        <p className="text-2xl text-brand-muted leading-relaxed max-w-3xl font-serif italic">
          The dznn core is built on a proprietary event-sourcing engine that
          separates intent from execution.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-48">
        <div className="lg:col-span-7">
          <ArchitectureIllustration />
        </div>
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="space-y-16">
            <div className="relative pl-8 border-l border-brand-border">
              <h4 className="text-xl font-serif mb-3">Stateless Execution</h4>
              <p className="text-brand-muted text-sm leading-relaxed">
                Compute is decoupled from storage, allowing for instantaneous
                failover and zero-downtime upgrades.
              </p>
            </div>
            <div className="relative pl-8 border-l border-brand-border">
              <h4 className="text-xl font-serif mb-3">Hardware Isolation</h4>
              <p className="text-brand-muted text-sm leading-relaxed">
                Sensitive operations are performed within Secure Enclaves,
                ensuring that keys are never exposed to the application layer.
              </p>
            </div>
            <div className="relative pl-8 border-l border-brand-border">
              <h4 className="text-xl font-serif mb-3">Formal Verification</h4>
              <p className="text-brand-muted text-sm leading-relaxed">
                Our core logic is mathematically proven to be correct,
                eliminating entire classes of financial bugs.
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="py-48 border-t border-brand-border">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-4xl font-serif mb-8 italic">
              The Event Stream
            </h2>
            <p className="text-brand-muted leading-relaxed">
              Unlike traditional databases that store the current state, dznn
              stores the sequence of events that led to that state. This
              provides an immutable, cryptographic audit trail by default.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h5 className="text-sm font-bold uppercase tracking-widest mb-4">
                  Replayability
                </h5>
                <p className="text-sm text-brand-muted leading-relaxed">
                  Reconstruct the entire ledger state at any microsecond in
                  history. Perfect for regulatory audits and forensic analysis.
                </p>
              </div>
              <div>
                <h5 className="text-sm font-bold uppercase tracking-widest mb-4">
                  Projection Engine
                </h5>
                <p className="text-sm text-brand-muted leading-relaxed">
                  Highly optimized read-models (projections) allow for complex
                  queries without impacting the performance of the write-heavy
                  event stream.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-48 bg-brand-ink text-brand-bg -mx-[max(2rem,calc((100vw-80rem)/2))] px-[max(2rem,calc((100vw-80rem)/2))] overflow-hidden relative">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="arch-grid"
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 60 0 L 0 0 0 60"
                  fill="none"
                  stroke="white"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#arch-grid)" />
          </svg>
        </div>
        <div className="content-max-width relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            <div className="lg:col-span-6">
              <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-brand-bg/40 block mb-6">
                Security Layer
              </span>
              <h2 className="text-5xl font-serif mb-10 leading-tight">
                Cryptographic <br />
                <span className="italic text-brand-bg/80">Determinism.</span>
              </h2>
              <p className="text-xl text-brand-bg/60 leading-relaxed font-serif italic">
                Every state transition is signed by a hardware-backed key,
                ensuring that the ledger is not just immutable, but provably
                authentic.
              </p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="space-y-12">
                <div className="flex gap-8 items-start">
                  <div className="text-2xl font-serif italic text-brand-bg/20">
                    01
                  </div>
                  <div>
                    <h4 className="text-lg font-serif mb-2">Merkle Proofs</h4>
                    <p className="text-sm text-brand-bg/40 leading-relaxed">
                      Verify the inclusion of any transaction in the ledger
                      without needing the full dataset.
                    </p>
                  </div>
                </div>
                <div className="flex gap-8 items-start">
                  <div className="text-2xl font-serif italic text-brand-bg/20">
                    02
                  </div>
                  <div>
                    <h4 className="text-lg font-serif mb-2">
                      Zero-Knowledge Compliance
                    </h4>
                    <p className="text-sm text-brand-bg/40 leading-relaxed">
                      Prove regulatory compliance without revealing sensitive
                      transaction details to third parties.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-32 border-t border-brand-border">
        <div>
          <h3 className="text-2xl font-serif mb-4">Linear Scale</h3>
          <p className="text-sm text-brand-muted leading-relaxed">
            Our architecture allows for horizontal scaling without the overhead
            of traditional distributed locks, maintaining performance as your
            ledger grows.
          </p>
        </div>
        <div>
          <h3 className="text-2xl font-serif mb-4">Zero Trust</h3>
          <p className="text-sm text-brand-muted leading-relaxed">
            Security is not a layer; it's the foundation. Every component is
            isolated and verified before any transaction is processed.
          </p>
        </div>
        <div>
          <h3 className="text-2xl font-serif mb-4">Event Sourcing</h3>
          <p className="text-sm text-brand-muted leading-relaxed">
            The ledger is a projection of immutable events, providing a perfect
            audit trail and the ability to reconstruct state at any point in
            time.
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default Architecture;
