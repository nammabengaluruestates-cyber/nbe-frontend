const items = [
  "BMRDA Approved",
  "Gated Communities",
  "Premium Amenities",
  "Clear Titles",
  "Prime Locations",
  "High ROI",
  "24/7 Security",
  "Luxury Living",
  "Clubhouse Access",
  "Underground Utilities",
];

export default function LuxuryMarquee() {
  const track = [...items, ...items];

  return (
    <div className="relative overflow-hidden bg-nbe-dark border-y border-nbe-gold/20 py-4">
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-nbe-dark to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-nbe-dark to-transparent z-10 pointer-events-none" />
      <div className="marquee-track flex whitespace-nowrap w-max">
        {track.map((item, i) => (
          <span key={i} className="flex items-center mx-6 text-nbe-gold/90 text-xs sm:text-sm tracking-[0.25em] uppercase font-medium">
            <span className="text-nbe-gold mr-4">✦</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
