import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SeoHead from "../components/SeoHead";
import { companyInfo } from "../data/projects";
import { FaPhone, FaEnvelope, FaLocationDot } from "react-icons/fa6";
import SectionTitle from "../components/SectionTitle";
import AnimateIn, { slideLeft, slideRight } from "../components/AnimateIn";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    project: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full px-4 py-3.5 border border-gray-200 bg-white/80 text-sm tracking-wide transition-all duration-300 outline-none";

  return (
    <>
      <SeoHead
        title="Contact"
        description="Contact Namma Bengaluru Estates for enquiries about plots, apartments and farmland in Bengaluru."
        keywords="contact NBE, property enquiry Bengaluru, real estate contact"
      />

      <section className="pt-28 pb-20 bg-gradient-to-b from-[#faf9f7] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle
            label="Get In Touch"
            title="Contact Us"
            subtitle="Reach out to our property builders & developers for site visits and luxury property enquiries"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimateIn variant={slideLeft}>
              <div id="enquiry" className="glass-card p-6 sm:p-8 scroll-mt-24">
                <h2 className="luxury-heading text-nbe-dark text-xl mb-6">Enquiry Form</h2>

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                        className="w-16 h-16 bg-nbe-gold/20 rounded-full flex items-center justify-center mx-auto mb-4"
                      >
                        <svg className="w-8 h-8 text-nbe-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </motion.div>
                      <h3 className="luxury-heading text-nbe-dark text-xl">Thank You!</h3>
                      <p className="text-gray-600 mt-2 text-sm">We&apos;ll get back to you within 24 hours.</p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      <div>
                        <label htmlFor="name" className="luxury-label mb-2 block">Full Name *</label>
                        <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} className={inputClass} placeholder="Your name" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="email" className="luxury-label mb-2 block">Email *</label>
                          <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} className={inputClass} placeholder="email@example.com" />
                        </div>
                        <div>
                          <label htmlFor="phone" className="luxury-label mb-2 block">Phone *</label>
                          <input id="phone" name="phone" type="tel" required value={form.phone} onChange={handleChange} className={inputClass} placeholder="+91 9036784448" />
                        </div>
                      </div>
                      <div>
                        <label htmlFor="project" className="luxury-label mb-2 block">Interested In</label>
                        <select id="project" name="project" value={form.project} onChange={handleChange} className={inputClass}>
                          <option value="">Select project type</option>
                          <option value="plots">Gated Community Plots</option>
                          <option value="apartment">Apartment</option>
                          <option value="farmland">Farmland</option>
                          <option value="general">General Enquiry</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="message" className="luxury-label mb-2 block">Message</label>
                        <textarea id="message" name="message" rows={4} value={form.message} onChange={handleChange} className={`${inputClass} resize-none`} placeholder="Tell us about your requirements..." />
                      </div>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full luxury-btn justify-center"
                      >
                        Submit Enquiry
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </AnimateIn>

            <AnimateIn variant={slideRight} className="space-y-6">
              <div className="glass-card p-6 sm:p-8">
                <h2 className="luxury-heading text-nbe-dark text-xl mb-6">Location Details</h2>
                <ul className="space-y-5">
                  {[
                    { Icon: FaLocationDot, title: "Office Address", value: companyInfo.address, href: null },
                    { Icon: FaPhone, title: "Phone", value: companyInfo.phone, href: `tel:${companyInfo.phone}` },
                    { Icon: FaEnvelope, title: "Email", value: companyInfo.email, href: `mailto:${companyInfo.email}` },
                  ].map(({ Icon, title, value, href }) => (
                    <motion.li
                      key={title}
                      whileHover={{ x: 4 }}
                      className="flex items-start gap-3"
                    >
                      <Icon className="text-nbe-gold mt-1 shrink-0" size={18} />
                      <div>
                        <p className="luxury-label text-[10px] mb-1">{title}</p>
                        {href ? (
                          <a href={href} className="text-gray-600 text-sm hover:text-nbe-gold transition-colors">{value}</a>
                        ) : (
                          <p className="text-gray-600 text-sm leading-relaxed max-w-sm">{value}</p>
                        )}
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <motion.div
                whileHover={{ scale: 1.01 }}
                className="overflow-hidden shadow-2xl border border-nbe-gold/20 h-72 sm:h-80"
              >
                <iframe
                  title="Namma Bengaluru Estates Location"
                  src={companyInfo.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </motion.div>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  );
}
