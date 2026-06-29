import { Link, useParams, Navigate } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { getProjectBySlug } from "../data/projects";

export default function ProjectPreview() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) return <Navigate to="/404" replace />;

  const typeLabel = {
    plot: "Gated Community Plot",
    apartment: "Apartment",
    farmland: "Farmland",
  };

  return (
    <>
      <SeoHead
        title={project.name}
        description={`${project.name} - ${project.approval} ${typeLabel[project.type]} in ${project.location}. ${project.shortDesc}`}
        keywords={`${project.name}, ${project.location}, BMRDA approved, Namma Bengaluru Estates`}
      />

      <section className="pt-24 pb-16 bg-gradient-to-b from-green-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-nbe-green">Home</Link>
            <span className="mx-2">/</span>
            <Link to={`/projects/${project.type === "plot" ? "plots" : project.type === "apartment" ? "apartments" : "farmland"}`} className="hover:text-nbe-green">
              {typeLabel[project.type]}s
            </Link>
            <span className="mx-2">/</span>
            <span className="text-nbe-dark">{project.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
            {/* Left - Content */}
            <div className="order-2 lg:order-1">
              <span className="inline-block px-3 py-1 bg-nbe-green text-white text-xs font-bold rounded-full uppercase">
                {project.approval}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-nbe-dark mt-4">{project.name}</h1>
              <p className="text-gray-500 mt-2 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                {project.location}
              </p>

              {project.priceFrom !== "Sold Out" ? (
                <div className="mt-6 p-5 bg-white rounded-xl shadow-md border border-gray-100">
                  <p className="text-sm text-gray-500">Starting from</p>
                  <p className="text-3xl font-bold text-nbe-green">
                    ₹{project.priceFrom}/-
                    <span className="text-base font-normal text-gray-600 ml-1">{project.priceUnit}</span>
                  </p>
                </div>
              ) : (
                <div className="mt-6 p-5 bg-gray-100 rounded-xl">
                  <p className="text-lg font-bold text-gray-600">Sold Out</p>
                </div>
              )}

              <p className="text-gray-600 mt-6 leading-relaxed">{project.description}</p>

              {project.plotSizes && (
                <div className="mt-6">
                  <h2 className="font-semibold text-nbe-dark mb-2">
                    {project.type === "plot" ? "Plot Sizes" : project.type === "apartment" ? "Configurations" : "Land Sizes"}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {project.plotSizes.map((size) => (
                      <span key={size} className="px-4 py-2 bg-green-50 text-nbe-green rounded-lg text-sm font-medium">
                        {size}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={project.brochure}
                  download
                  className="px-6 py-3 bg-nbe-green text-white rounded-lg font-semibold hover:bg-green-800 transition flex items-center gap-2"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Brochure download will be available soon. Please contact us for the brochure.");
                  }}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download Brochure
                </a>
                <Link
                  to={`/projects/${project.slug}/details`}
                  className="px-6 py-3 bg-nbe-dark text-white rounded-lg font-semibold hover:bg-nbe-green transition"
                >
                  More
                </Link>
                <Link
                  to="/contact#enquiry"
                  className="px-6 py-3 border-2 border-nbe-green text-nbe-green rounded-lg font-semibold hover:bg-nbe-green hover:text-white transition"
                >
                  Enquire Now
                </Link>
              </div>
            </div>

            {/* Right - Image */}
            <div className="order-1 lg:order-2">
              <div className="rounded-2xl overflow-hidden shadow-2xl sticky top-24">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-72 sm:h-96 lg:h-[500px] object-cover"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80";
                  }}
                />
                <div className="p-4 bg-nbe-dark text-white flex justify-between items-center">
                  <span className="text-sm uppercase font-semibold">{project.status} Project</span>
                  <span className="text-sm">{typeLabel[project.type]}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
