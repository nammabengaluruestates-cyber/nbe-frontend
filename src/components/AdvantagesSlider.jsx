import Slider from "./SlickSlider";
import { motion } from "framer-motion";
import { projectAdvantages } from "../data/projects";
import "slick-carousel/slick/slick.css";

export default function AdvantagesSlider() {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2600,
    speed: 800,
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: false,
    pauseOnHover: true,
    responsive: [{ breakpoint: 640, settings: { slidesToShow: 1 } }],
  };

  return (
    <div className="advantages-slider -mx-1 pb-10">
      <Slider {...settings}>
        {projectAdvantages.map((adv, i) => (
          <div key={adv.title} className="px-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
              className="glass-card p-5 h-full min-h-[140px] cursor-default"
            >
              <div className="flex items-start gap-3">
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className="w-11 h-11 shrink-0 rounded-full bg-gradient-to-br from-nbe-gold to-amber-600 flex items-center justify-center shadow-lg"
                >
                  <span className="text-nbe-dark text-lg font-serif">{adv.icon}</span>
                </motion.div>
                <div>
                  <h3 className="font-semibold text-nbe-dark text-sm tracking-wide">{adv.title}</h3>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">{adv.desc}</p>
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
