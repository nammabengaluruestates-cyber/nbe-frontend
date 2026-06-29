import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

function Counter({ value, duration = 2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const match = value.match(/^(\d+)(.*)$/);
  const numericEnd = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : value;

  useEffect(() => {
    if (!inView || !numericEnd) return;
    let current = 0;
    const step = numericEnd / (duration * 60);
    const timer = setInterval(() => {
      current += step;
      if (current >= numericEnd) {
        setCount(numericEnd);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, numericEnd, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function StatsCounter({ stats }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className="glass-card p-6 text-center group hover:-translate-y-2 transition-all duration-500"
          style={{ animationDelay: `${i * 0.1}s` }}
        >
          <div className="luxury-heading text-nbe-gold text-3xl group-hover:scale-110 transition-transform duration-300">
            <Counter value={stat.num} />
          </div>
          <div className="text-xs text-gray-600 mt-2 tracking-wider uppercase">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}
