import { useState } from "react";
import Slider from "./SlickSlider";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { luxuryFeatures } from "../data/projects";
import AdvantagesSlider from "./AdvantagesSlider";
import { SectionTitleLeft } from "./SectionTitle";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const featureSettings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3200,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    fade: true,
    pauseOnHover: true,
    beforeChange: (_, next) => setActiveIndex(next),
  };

  return (
    <>
      {/* Luxury features + auto-sliding advantages */}
      <section className="py-20 lux-section-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('/images/background.jpg')] bg-cover bg-center" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left - Auto sliding luxury gallery */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <SectionTitleLeft
                label="Curated Living"
                title="Luxury Lifestyle Gallery"
                subtitle="Premium interiors, scenic views & world-class amenities"
                light
              />

              <div className="rounded-sm overflow-hidden shadow-2xl relative border border-nbe-gold/20">
                <Slider {...featureSettings}>
                  {luxuryFeatures.map((item, i) => (
                    <div key={i} className="relative h-[340px] sm:h-[420px]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = "/images/white1.jpg";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-7">
                        <span className="inline-block px-4 py-1 bg-nbe-gold text-nbe-dark text-xs font-bold tracking-widest uppercase mb-3">
                          {item.tag}
                        </span>
                        <h3 className="luxury-heading text-white text-2xl sm:text-3xl">{item.title}</h3>
                      </div>
                    </div>
                  ))}
                </Slider>

                <div className="absolute bottom-5 right-5 flex gap-2 z-10">
                  {luxuryFeatures.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === activeIndex ? "bg-nbe-gold w-8" : "bg-white/40 w-2"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {luxuryFeatures.map((item) => (
                  <span
                    key={item.title}
                    className="px-4 py-1.5 border border-nbe-gold/30 text-nbe-gold-light text-xs tracking-wider uppercase rounded-sm"
                  >
                    {item.title}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right - Auto sliding advantages */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <SectionTitleLeft
                label="Why Invest With Us"
                title="Project Advantages"
                subtitle="Every NBE project is designed with premium standards, legal clarity & long-term value"
                light
              />
              <AdvantagesSlider />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About — content LEFT, image RIGHT */}
      <section className="py-20 bg-gradient-to-b from-[#faf9f7] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <span className="luxury-label">About NBE</span>
              <h2 className="luxury-heading text-nbe-dark mt-3">
                Life at Namma Bengaluru Estates
              </h2>
              <div className="luxury-divider-left mt-4 mb-6" />
              <p className="text-gray-600 leading-relaxed mb-4">
                <strong className="text-nbe-dark">Namma Bengaluru Estates</strong> is Bengaluru&apos;s
                trusted property builder and developer — crafting BMRDA-approved gated communities,
                luxury apartments, and managed farmland with uncompromising quality.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                From Sindoora Enclave to our legacy completed projects like Sairam Enclave and
                Kaveri Layout, we deliver clear titles, modern infrastructure, and a lifestyle
                defined by elegance and security.
              </p>
              <ul className="space-y-3 mb-8">
                {["BMRDA Approved Developments", "Gated Communities with 24/7 Security", "Premium Amenities & Infrastructure"].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                    <span className="w-6 h-6 rounded-full bg-nbe-gold/20 flex items-center justify-center text-nbe-gold text-xs">✦</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="luxury-btn">
                Discover Our Story
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2 relative"
            >
              <div className="absolute -inset-3 border border-nbe-gold/30 rounded-sm translate-x-3 translate-y-3 hidden sm:block" />
              <div className="relative overflow-hidden rounded-sm shadow-2xl">
                <img
                  src="/images/ab1.png"
                  alt="About Namma Bengaluru Estates"
                  className="w-full h-80 sm:h-[480px] object-cover"
                  onError={(e) => {
                    e.target.src = "/images/ab.png";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nbe-dark/60 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <p className="text-nbe-gold text-xs tracking-widest uppercase mb-1">Est. Legacy</p>
                  <p className="text-white luxury-heading text-2xl">Premium Living Redefined</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
