import { motion } from "motion/react";
import { useEffect } from "react";
import {
  Route,
  BrowserRouter as Router,
  Routes,
  useLocation,
} from "react-router-dom";
import { Footer } from "./components/Footer";
import Architecture from "./pages/Architecture";
import Capabilities from "./pages/Capabilities";
import Documentation from "./pages/Documentation";
import Home from "./pages/Home";
import { Navbar } from "./components/Navbar";

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Closing = () => (
  <section className="py-60 flex flex-col items-center justify-center text-center">
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 2 }}
      className="max-w-md"
    >
      <p className="text-brand-muted font-serif italic text-lg mb-12">
        The system awaits your inquiry.
      </p>
      <button className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-ink/40 hover:text-brand-ink transition-colors">
        Inquire
      </button>
    </motion.div>
  </section>
);

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen font-sans">
        <div className="grain" />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/architecture" element={<Architecture />} />
            <Route path="/capabilities" element={<Capabilities />} />
            <Route path="/documentation" element={<Documentation />} />
          </Routes>
          <Closing />
        </main>
        <Footer />
      </div>
    </Router>
  );
}
