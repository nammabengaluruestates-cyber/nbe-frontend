import { Link, useParams, Navigate } from "react-router-dom";
import SeoHead from "../components/SeoHead";
import { getProjectBySlug } from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) return <Navigate to="/404" replace />;

  return (
    <>
      <SeoHead
        title={`${project.name} - Full Details`}
        description={`Complete details of ${project.name} including amenities, connectivity and investment benefits. ${project.shortDesc}`}
        keywords={`${project.name} amenities, ${project.name} connectivity, invest ${project.location}`}
      />

      <section className="pt-24 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="text-sm text-gray-500 mb-6">
            <Link to="/" className="hover:text-nbe-green">Home</Link>
            <span className="mx-2">/</span>
            <Link to={`/projects/${slug}`} className="hover:text-nbe-green">{project.name}</Link>
            <span className="mx-2">/</span>
            <span className="text-nbe-dark">Details</span>
          </nav>

          <div className="mb-10">
            <span className="inline-block px-3 py-1 bg-nbe-green text-white text-xs font-bold rounded-full uppercase">
              {project.approval}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-nbe-dark mt-3">{project.name}</h1>
            <p className="text-gray-500 mt-2">{project.location}</p>
          </div>

          {/* About Project */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-nbe-dark mb-4 border-b border-gray-200 pb-2">
              About the Project
            </h2>
            <p className="text-gray-600 leading-relaxed max-w-4xl">{project.description}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Amenities */}
            <div className="lg:col-span-1 bg-green-50 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-nbe-dark mb-4">Amenities</h2>
              <ul className="space-y-3">
                {project.amenities.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-gray-700 text-sm">
                    <svg className="w-4 h-4 text-nbe-green shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Connectivity */}
            <div className="lg:col-span-1 bg-blue-50 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-nbe-dark mb-4">Connectivity</h2>
              <ul className="space-y-3">
                {project.connectivity.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-gray-700 text-sm">
                    <svg className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Why Invest */}
            <div className="lg:col-span-1 bg-amber-50 rounded-2xl p-6">
              <h2 className="text-xl font-bold text-nbe-dark mb-4">Why Invest</h2>
              <ul className="space-y-3">
                {project.whyInvest.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-gray-700 text-sm">
                    <svg className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Plot sizes / configurations */}
          {project.plotSizes && (
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-nbe-dark mb-4 border-b border-gray-200 pb-2">
                {project.type === "plot" ? "Available Plot Sizes" : project.type === "apartment" ? "Configurations" : "Land Sizes"}
              </h2>
              <div className="flex flex-wrap gap-3">
                {project.plotSizes.map((size) => (
                  <span key={size} className="px-6 py-3 bg-nbe-dark text-white rounded-xl font-semibold">
                    {size}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Gallery */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-nbe-dark mb-4 border-b border-gray-200 pb-2">Project Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[project.image, "/images/gallery.jpg", "/images/kitchen.jpg", "/images/balcony.png"].map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${project.name} gallery ${i + 1}`}
                  className="w-full h-40 object-cover rounded-xl shadow-md"
                  onError={(e) => {
                    e.target.src = `https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&q=80&sig=${i}`;
                  }}
                />
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-nbe-dark rounded-2xl p-8 sm:p-10 text-center text-white">
            <h2 className="text-2xl font-bold">Interested in {project.name}?</h2>
            <p className="text-gray-300 mt-2">Schedule a site visit or download the brochure today.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact#enquiry"
                className="px-8 py-3 bg-nbe-green rounded-lg font-semibold hover:bg-green-700 transition"
              >
                Book Site Visit
              </Link>
              <Link
                to={`/projects/${slug}`}
                className="px-8 py-3 border border-white/40 rounded-lg font-semibold hover:bg-white/10 transition"
              >
                Back to Project
              </Link>
              <a
                href={project.brochure}
                className="px-8 py-3 bg-nbe-gold text-nbe-dark rounded-lg font-semibold hover:bg-yellow-500 transition"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Brochure download will be available soon. Please contact us.");
                }}
              >
                Download Brochure
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
