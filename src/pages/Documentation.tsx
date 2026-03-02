import { Minus } from "lucide-react";
import { DocsIllustration } from "../components/Illustrations";

const Documentation = () => (
  <div className="pt-40 pb-24">
    <div className="content-max-width">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-32 items-center">
        <div className="lg:col-span-7">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-muted block mb-6">
            Documentation
          </span>
          <h1 className="text-6xl md:text-7xl font-serif mb-10 leading-tight">
            The Developer's <br />
            <span className="italic text-brand-ink/80">Masterpiece.</span>
          </h1>
          <p className="text-2xl text-brand-muted leading-relaxed max-w-2xl font-serif italic">
            Integration takes minutes, but the control it provides lasts for the
            life of your product.
          </p>
        </div>
        <div className="lg:col-span-5 relative h-[300px]">
          <DocsIllustration />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-48">
        <div className="lg:col-span-4">
          <h2 className="text-3xl font-serif mb-8 italic">Integration</h2>
          <p className="text-brand-muted leading-relaxed mb-10">
            We believe that great software should be a joy to implement. Our API
            is designed with the same care as our core engine—consistent,
            predictable, and powerful.
          </p>
          <ul className="space-y-4">
            {[
              "Type-safe SDKs",
              "Real-time Webhooks",
              "Sandbox Environment",
              "Comprehensive Docs",
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-sm font-semibold text-brand-ink"
              >
                <Minus className="w-4 h-4 text-brand-border" /> {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-8">
          <div className="bg-white p-10 rounded-2xl border border-brand-border shadow-inner relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-brand-border" />
                <div className="w-2.5 h-2.5 rounded-full bg-brand-border" />
                <div className="w-2.5 h-2.5 rounded-full bg-brand-border" />
              </div>
            </div>
            <pre className="text-sm font-mono text-brand-ink leading-relaxed overflow-x-auto">
              <code>{`// Initialize the dznn client
const client = new Dznn({
  apiKey: process.env.DZNN_SECRET,
  environment: 'production'
});

// Execute a cross-border settlement
const result = await client.settlements.create({
  source: 'acc_primary_usd',
  destination: 'acc_partner_eur',
  amount: 5000000, // $50,000.00
  compliance: {
    purpose: 'trade_finance',
    documentation_id: 'doc_9921'
  }
});

console.log(\`Settled: \${result.status}\`);`}</code>
            </pre>
          </div>
        </div>
      </div>

      <section className="py-48 border-t border-brand-border mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-4xl font-serif mb-8 italic">API Reference</h2>
            <p className="text-brand-muted leading-relaxed">
              Our RESTful API is designed around resource-oriented URLs, uses
              standard HTTP response codes, and returns JSON-encoded responses.
            </p>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="space-y-12">
              {[
                {
                  title: "Authentication",
                  desc: "Authenticate your requests by including your secret API key in the Authorization header.",
                },
                {
                  title: "Errors",
                  desc: "dznn uses conventional HTTP response codes to indicate the success or failure of an API request.",
                },
                {
                  title: "Idempotency",
                  desc: "The dznn API supports idempotency for safely retrying requests without accidentally performing the same operation twice.",
                },
              ].map((item) => (
                <div key={item.title} className="group">
                  <h4 className="text-xl font-serif mb-2 group-hover:italic transition-all">
                    {item.title}
                  </h4>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-48 bg-brand-bg border-y border-brand-border mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-2xl font-serif mb-4 italic">
              SDKs & Libraries
            </h3>
            <p className="text-sm text-brand-muted leading-relaxed mb-6">
              Official libraries for all major languages, maintained by our core
              engineering team.
            </p>
            <div className="flex flex-wrap gap-4">
              {["Node.js", "Python", "Go", "Ruby", "Java"].map((lang) => (
                <span
                  key={lang}
                  className="px-3 py-1 bg-white border border-brand-border rounded-full text-[10px] uppercase font-bold tracking-widest"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-serif mb-4 italic">Webhooks</h3>
            <p className="text-sm text-brand-muted leading-relaxed">
              Receive real-time notifications for ledger events, settlement
              completions, and compliance alerts.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-serif mb-4 italic">Sandbox</h3>
            <p className="text-sm text-brand-muted leading-relaxed">
              Test your integration in a mirrored environment with mock assets
              and simulated regulatory responses.
            </p>
          </div>
        </div>
      </section>

      <div className="py-24 text-center">
        <h2 className="text-3xl font-serif mb-8 italic text-brand-muted">
          Ready to build?
        </h2>
        <button className="px-12 py-4 bg-brand-ink text-brand-bg text-sm uppercase tracking-[0.2em] font-bold rounded-full hover:bg-brand-accent transition-colors">
          Get API Keys
        </button>
      </div>
    </div>
  </div>
);

export default Documentation;
