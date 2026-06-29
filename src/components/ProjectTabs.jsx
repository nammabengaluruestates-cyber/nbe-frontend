import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { getProjectsByStatus } from "../data/projects";
import SectionTitle from "./SectionTitle";
import AnimateIn from "./AnimateIn";

const tabs = [
  { key: "ongoing", label: "Ongoing" },
  { key: "upcoming", label: "Upcoming" },
  { key: "completed", label: "Completed" },
];

const statusStyle = {
  ongoing: "bg-nbe-green text-white",
  upcoming: "bg-nbe-gold text-nbe-dark",
  completed: "bg-nbe-charcoal text-nbe-gold border border-nbe-gold/40",
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
  exit: { transition: { staggerChildren: 0.05, staggerDirection: -1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
  exit: { opacity: 0, y: -20, scale: 0.96, transition: { duration: 0.3 } },
};

function getProjectsGridClass(count) {
  if (count === 1) {
    return "grid grid-cols-1 gap-8 max-w-md mx-auto w-full";
  }
  if (count === 2) {
    return "grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto w-full";
  }
  return "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full";
}

export default function ProjectTabs() {
  const [activeTab, setActiveTab] = useState("ongoing");
  const filtered = getProjectsByStatus(activeTab);

  return (
    <section className="py-24 bg-gradient-to-b from-white to-[#faf9f7]" id="projects">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle
          label="Portfolio"
          title="Our Premium Projects"
          subtitle="Explore completed landmarks, ongoing developments and upcoming luxury estates"
        />

        <AnimateIn className="flex justify-center gap-3 mb-14 flex-wrap">
          {tabs.map((tab) => (
            <motion.button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className={`px-7 py-3 text-xs font-semibold tracking-[0.15em] uppercase transition-all duration-400 ${
                activeTab === tab.key
                  ? "bg-nbe-dark text-nbe-gold shadow-xl border border-nbe-gold/40"
                  : "bg-transparent text-gray-600 border border-gray-200 hover:border-nbe-gold/50 hover:text-nbe-dark"
              }`}
            >
              {tab.label}
            </motion.button>
          ))}
        </AnimateIn>

        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center text-gray-500 py-12"
            >
              No projects in this category yet.
            </motion.p>
          ) : (
            <motion.div
              key={activeTab}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={getProjectsGridClass(filtered.length)}
            >
              {filtered.map((project) => (
                <motion.article
                  key={project.slug}
                  variants={cardVariants}
                  className="group luxury-card-shine bg-white border border-gray-100 overflow-hidden hover:shadow-2xl transition-shadow duration-500"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-56 object-cover group-hover:scale-110 transition duration-700 ease-out"
                      onError={(e) => {
                        e.target.src = "/images/plot.png";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-nbe-dark/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className={`absolute top-4 right-4 px-3 py-1 text-[10px] font-bold tracking-widest uppercase ${statusStyle[project.status]}`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="p-6 border-t border-nbe-gold/10">
                    <span className="text-[10px] font-semibold text-nbe-gold tracking-widest uppercase">{project.approval}</span>
                    <h3 className="luxury-heading text-nbe-dark text-xl mt-2 group-hover:text-nbe-gold transition-colors duration-300">
                      {project.name}
                    </h3>
                    <p className="text-gray-500 text-xs mt-1 tracking-wide">{project.location}</p>
                    <p className="text-gray-600 text-sm mt-3 line-clamp-2 leading-relaxed">{project.shortDesc}</p>
                    {project.priceFrom !== "Sold Out" && (
                      <p className="mt-4 text-nbe-dark font-semibold">
                        <span className="text-nbe-gold text-xs tracking-wider uppercase mr-2">From</span>
                        ₹{project.priceFrom}/- {project.priceUnit}
                      </p>
                    )}
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-block mt-5 w-full text-center py-3 border border-nbe-dark text-nbe-dark text-xs font-semibold tracking-widest uppercase hover:bg-nbe-dark hover:text-nbe-gold transition-all duration-400"
                    >
                      Explore More
                    </Link>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
