import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaInstagram, FaFacebookF, FaLinkedinIn, FaYoutube, FaXTwitter } from "react-icons/fa6";
import { companyInfo } from "../data/projects";
import AnimateIn, { StaggerGroup, StaggerItem } from "./AnimateIn";
import BrandMark from "./BrandMark";

const socialIcons = [
  { Icon: FaInstagram, href: companyInfo.social.instagram, label: "Instagram" },
  { Icon: FaFacebookF, href: companyInfo.social.facebook, label: "Facebook" },
  { Icon: FaLinkedinIn, href: companyInfo.social.linkedin, label: "LinkedIn" },
  { Icon: FaYoutube, href: companyInfo.social.youtube, label: "YouTube" },
  { Icon: FaXTwitter, href: companyInfo.social.twitter, label: "Twitter" },
];

export default function Footer() {
  return (
    <footer className="w-full lux-section-dark text-white border-t border-nbe-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <StaggerItem>
            <BrandMark light linkToHome logoClassName="h-[4.5rem] sm:h-20 w-auto max-w-[220px] object-contain" />
            <p className="text-gray-400 text-sm leading-relaxed mt-5">
              {companyInfo.description}
            </p>
            <p className="text-nbe-gold/80 text-xs tracking-widest uppercase mt-3">
              {companyInfo.tagline}
            </p>
          </StaggerItem>

          <StaggerItem>
            <h4 className="luxury-label mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                { to: "/", label: "Home" },
                { to: "/projects/plots", label: "Gated Community Plots" },
                { to: "/projects/apartments", label: "Apartments" },
                { to: "/projects/farmland", label: "Farmland" },
                { to: "/about", label: "About Us" },
                { to: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-nbe-gold transition-colors duration-300 tracking-wide">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          <StaggerItem>
            <h4 className="luxury-label mb-5">Office Address</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="leading-relaxed">{companyInfo.address}</li>
              <li>
                <a href={`tel:${companyInfo.phone}`} className="hover:text-nbe-gold transition-colors">
                  {companyInfo.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${companyInfo.email}`} className="hover:text-nbe-gold transition-colors">
                  {companyInfo.email}
                </a>
              </li>
            </ul>
          </StaggerItem>

          <StaggerItem>
            <h4 className="luxury-label mb-5">Follow Us</h4>
            <div className="flex gap-3 flex-wrap">
              {socialIcons.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-11 h-11 rounded-sm border border-nbe-gold/30 bg-white/5 flex items-center justify-center hover:bg-nbe-gold hover:text-nbe-dark hover:border-nbe-gold transition-colors duration-300"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
            <Link to="/contact#enquiry" className="inline-block mt-6 luxury-btn text-xs py-2.5 px-5">
              Enquiry Now
            </Link>
          </StaggerItem>
        </StaggerGroup>

        <AnimateIn className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <BrandMark light showTagline={false} logoClassName="h-12 sm:h-14 w-auto max-w-[140px] object-contain opacity-90" />
          <p className="text-sm text-gray-500 tracking-wider text-center sm:text-right">
            © {new Date().getFullYear()} {companyInfo.name}. Property Builders & Developers. All rights reserved.
          </p>
        </AnimateIn>
      </div>
    </footer>
  );
}
