import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => (
  <footer className="py-32 bg-brand-bg border-t border-brand-border">
    <div className="content-max-width">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
        <div className="md:col-span-4">
          <div className="text-3xl font-serif font-semibold mb-8">dznn</div>
          <p className="text-brand-muted leading-relaxed max-w-xs">
            Crafting the future of institutional finance through intentional
            design and uncompromising engineering.
          </p>
        </div>
        <div className="md:col-span-2 md:col-start-6">
          <h5 className="text-[10px] uppercase tracking-widest font-bold text-brand-ink mb-6">
            System
          </h5>
          <ul className="space-y-4 text-sm text-brand-muted">
            <li>
              <Link to="/architecture" className="hover:text-brand-ink">
                Architecture
              </Link>
            </li>
            <li>
              <a href="#" className="hover:text-brand-ink">
                Security
              </a>
            </li>
            <li>
              <Link to="/capabilities" className="hover:text-brand-ink">
                Capabilities
              </Link>
            </li>
            <li>
              <a href="#" className="hover:text-brand-ink">
                Status
              </a>
            </li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <h5 className="text-[10px] uppercase tracking-widest font-bold text-brand-ink mb-6">
            Company
          </h5>
          <ul className="space-y-4 text-sm text-brand-muted">
            <li>
              <a href="#" className="hover:text-brand-ink">
                About
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-brand-ink">
                Journal
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-brand-ink">
                Careers
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-brand-ink">
                Contact
              </a>
            </li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h5 className="text-[10px] uppercase tracking-widest font-bold text-brand-ink mb-6">
            Newsletter
          </h5>
          <p className="text-sm text-brand-muted mb-6">
            Receive our quarterly journal on financial architecture.
          </p>
          <div className="flex border-b border-brand-ink pb-2">
            <input
              type="email"
              placeholder="Email Address"
              className="bg-transparent text-sm w-full outline-none"
            />
            <button>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      <div className="pt-12 border-t border-brand-border flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] uppercase tracking-widest font-semibold text-brand-muted">
        <div className="flex gap-10">
          <a href="#" className="hover:text-brand-ink">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-brand-ink">
            Terms of Service
          </a>
          <a href="#" className="hover:text-brand-ink">
            Cookie Policy
          </a>
        </div>
        <div>© 2024 dznn Systems Inc. All Rights Reserved.</div>
      </div>
    </div>
  </footer>
);
