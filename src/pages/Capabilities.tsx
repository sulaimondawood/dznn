import { CapabilitiesIllustration } from "../components/Illustrations";

const CapabilityItem = ({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) => (
  <div className="group py-16 border-b border-brand-border last:border-0 relative overflow-hidden">
    <div className="absolute -right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-5 transition-opacity duration-500">
      <svg
        width="200"
        height="200"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle
          cx="50"
          cy="50"
          r="40"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-brand-ink"
        />
        <path
          d="M50 10 L50 90 M10 50 L90 50"
          stroke="currentColor"
          strokeWidth="0.5"
          className="text-brand-ink"
        />
      </svg>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-baseline relative z-10">
      <div className="md:col-span-1 text-xs font-mono text-brand-muted">
        {number}
      </div>
      <div className="md:col-span-4">
        <h3 className="text-3xl font-serif group-hover:italic transition-all duration-300">
          {title}
        </h3>
      </div>
      <div className="md:col-span-6 md:col-start-7">
        <p className="text-xl text-brand-muted leading-relaxed font-serif italic">
          {description}
        </p>
      </div>
    </div>
  </div>
);

const Capabilities = () => (
  <div className="pt-40 pb-24">
    <div className="content-max-width">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-32 items-end">
        <div className="lg:col-span-7">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted block mb-6">
            Capabilities
          </span>
          <h1 className="text-6xl md:text-7xl font-serif mb-10 leading-tight">
            Refined <br />
            <span className="italic text-brand-ink/80">Operations.</span>
          </h1>
          <p className="text-2xl text-brand-muted leading-relaxed max-w-2xl font-serif italic">
            dznn provides a suite of tools for institutions that demand absolute
            precision and aesthetic integrity.
          </p>
        </div>
        <div className="lg:col-span-5 relative h-[300px]">
          <CapabilitiesIllustration />
        </div>
      </div>

      <div className="border-t border-brand-border mb-32">
        <CapabilityItem
          number="01"
          title="Atomic Settlement"
          description="Instantaneous resolution of complex multi-party transactions. Our engine ensures that every movement of value is either complete or non-existent."
        />
        <CapabilityItem
          number="02"
          title="Embedded Compliance"
          description="Regulatory logic is woven into the very fabric of the transaction. Define rules once, and let the system enforce them with mathematical certainty."
        />
        <CapabilityItem
          number="03"
          title="Immutable Lineage"
          description="A cryptographic record of every state change, providing a transparent and unalterable audit trail that satisfies the most rigorous institutional requirements."
        />
        <CapabilityItem
          number="04"
          title="Multi-Asset Support"
          description="Native support for any asset class, from traditional currencies to digital assets, all within a single unified ledger system."
        />
      </div>

      <section className="py-48 border-y border-brand-border bg-white/40 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-4">
            <h2 className="text-4xl font-serif leading-tight italic">
              Institutional <br />
              Custody.
            </h2>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <p className="text-2xl font-serif text-brand-ink leading-relaxed mb-8">
              Secure your assets with hardware-backed keys and multi-signature
              workflows that mirror your organizational structure.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <h5 className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-3">
                  Policy Engine
                </h5>
                <p className="text-sm text-brand-muted leading-relaxed">
                  Define complex approval workflows based on amount, asset type,
                  or destination.
                </p>
              </div>
              <div>
                <h5 className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-3">
                  Cold Storage Bridge
                </h5>
                <p className="text-sm text-brand-muted leading-relaxed">
                  Seamlessly move assets between high-frequency hot wallets and
                  secure offline vaults.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-48 mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          <div className="lg:col-span-6">
            <span className="text-[10px] uppercase tracking-[0.5em] font-bold text-brand-muted block mb-6">
              Cross-Border
            </span>
            <h2 className="text-5xl font-serif mb-10 leading-tight">
              Unified <br />
              <span className="italic text-brand-ink/80">Settlement.</span>
            </h2>
            <p className="text-xl text-brand-muted leading-relaxed font-serif italic mb-10">
              Eliminate the friction of correspondent banking with a single,
              global settlement layer that operates 24/7/365.
            </p>
            <div className="flex gap-12">
              <div>
                <div className="text-3xl font-serif italic mb-1">0%</div>
                <div className="text-[10px] uppercase tracking-widest text-brand-muted">
                  Settlement Risk
                </div>
              </div>
              <div>
                <div className="text-3xl font-serif italic mb-1">24/7</div>
                <div className="text-[10px] uppercase tracking-widest text-brand-muted">
                  Availability
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="bg-brand-bg p-12 rounded-3xl border border-brand-border">
              <h4 className="text-xl font-serif mb-6 italic">
                Programmable Compliance
              </h4>
              <p className="text-sm text-brand-muted leading-relaxed mb-8">
                Automate KYC/AML checks at the protocol level. Transactions that
                don't meet your jurisdiction's requirements are rejected before
                they ever reach the ledger.
              </p>
              <ul className="space-y-4">
                {[
                  "Real-time Sanctions Screening",
                  "Automated Tax Reporting",
                  "Jurisdiction-Specific Rulesets",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-xs font-semibold text-brand-ink"
                  >
                    <div className="w-1 h-1 rounded-full bg-brand-ink" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
);

export default Capabilities;
