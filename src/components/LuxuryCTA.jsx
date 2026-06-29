import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { companyInfo } from "../data/projects";
import AnimateIn from "./AnimateIn";

export default function LuxuryCTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/images/background.jpg"
          alt=""
          className="w-full h-full object-cover ken-burns-slow"
          aria-hidden
        />
        <div className="absolute inset-0 bg-nbe-dark/88" />
        <div className="absolute inset-0 bg-gradient-to-r from-nbe-dark via-nbe-dark/90 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <AnimateIn className="max-w-2xl">
          <span className="luxury-label">Begin Your Journey</span>
          <p className="text-nbe-gold/80 text-xs tracking-[0.2em] uppercase mt-2 mb-1">{companyInfo.tagline}</p>
          <h2 className="luxury-heading text-white mt-4 text-3xl sm:text-5xl">
            Own Your Piece of Bengaluru&apos;s Finest
          </h2>
          <div className="luxury-divider-left mt-5 mb-6" />
          <p className="text-gray-300 leading-relaxed text-lg font-light">
            As premier property builders & developers, we invite you to schedule a private site visit today.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
              <Link to="/contact#enquiry" className="luxury-btn">
                Book Site Visit
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
              <a href={`tel:${companyInfo.phone}`} className="luxury-btn-outline">
                Call {companyInfo.phone}
              </a>
            </motion.div>
          </div>
        </AnimateIn>
      </div>

      <div className="absolute top-1/2 right-8 w-32 h-32 border border-nbe-gold/20 rounded-full animate-float hidden lg:block" />
      <div className="absolute bottom-12 right-1/4 w-20 h-20 border border-nbe-gold/10 rounded-full animate-float-delayed hidden lg:block" />
    </section>
  );
}
