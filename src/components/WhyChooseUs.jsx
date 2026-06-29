import { useState } from "react";
import { whyChooseUs } from "../data/projects";
import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";

function WhyCard({ item, index }) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12 }}
      className="h-full min-h-[240px] rounded-sm bg-white/95 backdrop-blur-md border border-nbe-gold/25 p-6 sm:p-7 flex flex-col items-center text-center overflow-hidden shadow-lg hover:border-nbe-gold/50 hover:shadow-xl transition-all duration-300 group"
    >
      <div className="shrink-0 mb-4">
        {!imgError ? (
          <img
            src={item.icon}
            alt=""
            className="w-12 h-12 object-contain group-hover:scale-110 transition duration-300"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-nbe-gold/15 flex items-center justify-center">
            <span className="text-nbe-gold text-lg">✦</span>
          </div>
        )}
      </div>

      <h3 className="font-serif text-base sm:text-lg font-semibold text-nbe-dark leading-snug w-full px-1 break-words">
        {item.title}
      </h3>

      <p className="text-gray-600 mt-3 text-xs sm:text-sm leading-relaxed w-full flex-1">
        {item.desc}
      </p>
    </motion.div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="py-20 lux-section-dark relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] bg-[url('/images/white1.jpg')] bg-cover bg-center" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <SectionTitle
          label="Excellence"
          title="Why Choose Namma Bengaluru Estates?"
          subtitle="Trusted property builders & developers serving discerning homeowners across Bengaluru"
          light
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto items-stretch">
          {whyChooseUs.map((item, i) => (
            <WhyCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
