import { useEffect } from "react";

export default function SeoHead({ title, description, keywords }) {
  useEffect(() => {
    document.title = title
      ? `${title} | Namma Bengaluru Estates`
      : "Namma Bengaluru Estates | Premium Properties in Bengaluru";

    const setMeta = (name, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.name = name;
        document.head.appendChild(el);
      }
      el.content = content;
    };

    setMeta("description", description);
    setMeta("keywords", keywords);
  }, [title, description, keywords]);

  return null;
}
