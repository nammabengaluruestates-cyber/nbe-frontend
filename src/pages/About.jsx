import SeoHead from "../components/SeoHead";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { companyInfo } from "../data/projects";
import SectionTitle from "../components/SectionTitle";
import AnimateIn, { slideLeft, slideRight } from "../components/AnimateIn";
import StatsCounter from "../components/StatsCounter";

const stats = [
  { num: "10+", label: "Projects Delivered" },
  { num: "500+", label: "Happy Customers" },
  { num: "15+", label: "Years Experience" },
  { num: "100%", label: "Legal Compliance" },
];

export default function About() {
  return (
    <>
      <SeoHead
        title="About Us"
        description="Learn about Namma Bengaluru Estates - your trusted partner for BMRDA approved plots, apartments and farmland in Bengaluru."
        keywords="about Namma Bengaluru Estates, real estate Bengaluru, NBE"
      />

      <section className="pt-28 pb-20 bg-gradient-to-b from-[#faf9f7] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle
            label="Our Legacy"
            title="About Namma Bengaluru Estates"
            subtitle={`${companyInfo.tagline} — building dreams and shaping premium communities across Bengaluru`}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <AnimateIn variant={slideLeft}>
              <span className="luxury-label">Welcome</span>
              <h2 className="luxury-heading text-nbe-dark mt-3 text-3xl sm:text-4xl">
                Crafting Luxury Estates Since Day One
              </h2>
              <div className="luxury-divider-left mt-4 mb-6" />
              <p className="text-gray-600 leading-relaxed mb-4">
                <strong className="text-nbe-dark">Namma Bengaluru Estates (NBE)</strong> is a leading
                property builder and developer dedicated to shaping urban and rural living in Bengaluru.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our BMRDA-approved gated community projects offer secure investments with clear titles,
                modern amenities, and strategic locations from ₹6799/sqft.
              </p>
              <p className="text-gray-600 leading-relaxed">
                With completed landmarks including Sairam Enclave, Kaveri Layout, HMT Gajaria Layout,
                and Balaji Enclave — and ongoing Sindoora Enclave — we deliver on every promise.
              </p>
            </AnimateIn>

            <AnimateIn variant={slideRight} className="relative">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="absolute -inset-3 border border-nbe-gold/30 translate-x-3 translate-y-3 hidden sm:block animate-float-delayed" />
                <img
                  src="/images/ab.png"
                  alt="About Namma Bengaluru Estates"
                  className="relative shadow-2xl w-full h-80 sm:h-[460px] object-cover"
                  onError={(e) => {
                    e.target.src = "/images/de.jpg";
                  }}
                />
              </motion.div>
            </AnimateIn>
          </div>

          <AnimateIn className="mt-20">
            <StatsCounter stats={stats} />
          </AnimateIn>

          <div className="mt-20">
            <SectionTitle label="Purpose" title="Mission & Vision" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {[
                { title: "Mission", text: "To provide legally compliant, premium real estate solutions that empower families to build dream homes and secure lasting financial value." },
                { title: "Vision", text: "To become Bengaluru's most trusted luxury real estate brand — known for integrity, exceptional developments, and world-class customer service." },
              ].map((item, i) => (
                <AnimateIn key={item.title} custom={i} className="glass-card p-8 text-left hover:-translate-y-1 transition-transform duration-400">
                  <h3 className="luxury-heading text-nbe-dark text-xl mb-3">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
                </AnimateIn>
              ))}
            </div>
          </div>

          <AnimateIn className="mt-14 text-center">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
              <Link to="/contact#enquiry" className="luxury-btn">
                Get in Touch — {companyInfo.phone}
              </Link>
            </motion.div>
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
