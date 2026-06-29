import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { getProjectsByType } from "../data/projects";

const typeConfig = {
  plot: {
    title: "Gated Community Plots",
    description: "BMRDA approved gated community plots in prime Bengaluru locations. Secure investments with clear titles.",
    keywords: "gated community plots Bengaluru, BMRDA approved plots, residential plots Nelamangala",
  },
  apartment: {
    title: "Apartments",
    description: "Luxury 2 & 3 BHK apartments with premium amenities in Bengaluru's best locations.",
    keywords: "apartments Bengaluru, luxury flats, 2 BHK 3 BHK Bengaluru",
  },
  farmland: {
    title: "Farmland",
    description: "Managed farmland investments with clear titles and organic farming options near Bengaluru.",
    keywords: "farmland Bengaluru, agricultural land, farm investment Karnataka",
  },
};

function getProjectsGridClass(count) {
  if (count === 1) return "grid grid-cols-1 gap-8 max-w-md mx-auto w-full";
  if (count === 2) return "grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto w-full";
  return "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full";
}

export default function ProjectList({ type }) {
  const config = typeConfig[type];
  const projects = getProjectsByType(type);

  return (
    <>
      <SeoHead
        title={config.title}
        description={config.description}
        keywords={config.keywords}
      />

      <section className="pt-24 pb-16 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-nbe-dark">{config.title}</h1>
            <p className="text-gray-600 mt-3 max-w-2xl mx-auto">{config.description}</p>
          </div>

          <div className={getProjectsGridClass(projects.length)}>
            {projects.map((project) => (
              <article
                key={project.slug}
                className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-52 object-cover group-hover:scale-105 transition duration-500"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80";
                    }}
                  />
                  <span className="absolute top-4 right-4 px-3 py-1 text-xs font-bold text-white rounded-full uppercase bg-nbe-green">
                    {project.status}
                  </span>
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-nbe-green uppercase">{project.approval}</span>
                  <h2 className="text-xl font-bold text-nbe-dark mt-1">{project.name}</h2>
                  <p className="text-gray-500 text-sm mt-1">{project.location}</p>
                  <p className="text-gray-600 text-sm mt-3">{project.shortDesc}</p>
                  {project.priceFrom !== "Sold Out" && (
                    <p className="mt-3 text-nbe-green font-bold">
                      From ₹{project.priceFrom}/- {project.priceUnit}
                    </p>
                  )}
                  <Link
                    to={`/projects/${project.slug}`}
                    className="inline-block mt-5 w-full text-center px-5 py-2.5 bg-nbe-dark text-white rounded-lg font-semibold hover:bg-nbe-green transition"
                  >
                    View Project
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
