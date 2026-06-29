import Slider from "./SlickSlider";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { heroSlides, companyInfo } from "../data/projects";
import { Link } from "react-router-dom";

export default function HeroSlider() {
  const settings = {
    dots: true,
    fade: true,
    infinite: true,
    autoplay: true,
    speed: 1400,
    autoplaySpeed: 5000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    pauseOnHover: true,
  };

  return (
    <section className="relative w-full h-[92vh] min-h-[580px] mt-[64px] overflow-hidden">
      <div className="absolute inset-0 gold-particles opacity-30 z-10 pointer-events-none" />
      <Slider {...settings} className="h-full hero-slider">
        {heroSlides.map((slide, index) => (
          <div key={index} className="relative h-[92vh] min-h-[580px] overflow-hidden">
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover ken-burns"
              onError={(e) => {
                e.target.src = "/images/background.jpg";
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/25" />
            <div className="absolute inset-0 bg-gradient-to-t from-nbe-dark via-transparent to-transparent" />

            <div className="absolute inset-0 flex items-center z-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
                <div className="max-w-3xl text-white hero-stagger">
                  <span className="inline-block px-4 py-1.5 border border-nbe-gold/60 text-nbe-gold text-xs font-semibold tracking-[0.3em] uppercase mb-2">
                    {companyInfo.tagline}
                  </span>
                  <span className="block text-sm text-white/80 tracking-widest uppercase mb-6">
                    {companyInfo.name}
                  </span>
                  <h1 className="luxury-heading text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl drop-shadow-2xl">
                    {slide.title}
                  </h1>
                  <div className="h-0.5 bg-gradient-to-r from-nbe-gold to-transparent my-6 hero-line max-w-24" />
                  <p className="text-base sm:text-lg md:text-xl text-gray-200 font-light tracking-wide max-w-xl leading-relaxed">
                    {slide.subtitle}
                  </p>
                  <div className="mt-10 flex flex-wrap gap-4">
                    <Link to="/contact#enquiry" className="luxury-btn pulse-gold">
                      Enquiry Now
                    </Link>
                    <Link to="/projects/plots" className="luxury-btn-outline">
                      Explore Projects
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-float pointer-events-none">
        <span className="text-[10px] text-nbe-gold/70 tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-nbe-gold to-transparent" />
      </div>
    </section>
  );
}
