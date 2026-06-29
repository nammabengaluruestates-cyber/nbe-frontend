import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaWhatsapp, FaPhone } from "react-icons/fa6";
import { companyInfo } from "../data/projects";

const btnMotion = {
  whileHover: { scale: 1.08, y: -2 },
  whileTap: { scale: 0.95 },
};

export default function FloatingActions() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      className="fixed right-3 sm:right-5 bottom-20 sm:bottom-6 z-[60] flex flex-col items-end gap-3"
    >
      <motion.div {...btnMotion}>
        <Link
          to="/contact#enquiry"
          className="flex items-center gap-2 px-4 sm:px-5 py-3 bg-gradient-to-r from-nbe-gold to-amber-600 text-nbe-dark rounded-sm shadow-xl text-xs font-bold tracking-widest uppercase"
          aria-label="Enquiry Now"
        >
          <span className="hidden sm:inline">Enquiry</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </Link>
      </motion.div>

      <div className="flex flex-row items-center gap-3">
        <motion.a
          {...btnMotion}
          href={`https://wa.me/${companyInfo.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-sm shadow-xl hover:bg-green-600 transition-colors"
          aria-label="WhatsApp"
        >
          <FaWhatsapp size={26} />
        </motion.a>

        <motion.a
          {...btnMotion}
          href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}
          className="flex items-center justify-center w-14 h-14 bg-blue-600 text-white rounded-sm shadow-xl hover:bg-blue-700 transition-colors"
          aria-label="Call us"
        >
          <FaPhone size={22} />
        </motion.a>
      </div>
    </motion.div>
  );
}
