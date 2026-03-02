import { Menu, X } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "motion/react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-brand-border bg-brand-bg/90 backdrop-blur-md">
      <div className="content-max-width h-20 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <Link
            to="/"
            className="text-2xl font-serif tracking-tighter font-semibold"
          >
            dznn
          </Link>
          <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-[0.15em] font-semibold text-brand-muted">
            <Link
              to="/architecture"
              className="hover:text-brand-ink transition-colors"
            >
              Architecture
            </Link>
            <Link
              to="/capabilities"
              className="hover:text-brand-ink transition-colors"
            >
              Capabilities
            </Link>
            <Link
              to="/documentation"
              className="hover:text-brand-ink transition-colors"
            >
              Documentation
            </Link>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#"
            className="text-[11px] uppercase tracking-[0.15em] font-semibold text-brand-muted hover:text-brand-ink"
          >
            Login
          </a>
          <button className="px-6 py-2.5 bg-brand-ink text-brand-bg text-[11px] uppercase tracking-[0.15em] font-semibold rounded-full hover:bg-brand-accent transition-colors">
            Inquire
          </button>
        </div>
        <button
          className="md:hidden p-2 text-brand-ink"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 w-full bg-brand-bg border-b border-brand-border md:hidden overflow-hidden"
          >
            <div className="content-max-width py-12 flex flex-col gap-8 text-center">
              <Link to="/architecture" className="text-xl font-serif">
                Architecture
              </Link>
              <Link to="/capabilities" className="text-xl font-serif">
                Capabilities
              </Link>
              <Link to="/documentation" className="text-xl font-serif">
                Documentation
              </Link>
              <div className="h-px bg-brand-border w-1/4 mx-auto" />
              <a
                href="#"
                className="text-sm uppercase tracking-widest font-semibold text-brand-muted"
              >
                Login
              </a>
              <button className="mx-auto px-8 py-3 bg-brand-ink text-brand-bg text-sm uppercase tracking-widest font-semibold rounded-full">
                Inquire
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
