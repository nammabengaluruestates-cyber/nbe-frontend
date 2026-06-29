import { Link } from "react-router-dom";
import SeoHead from "../components/SeoHead";

export default function NotFound() {
  return (
    <>
      <SeoHead title="Page Not Found" description="The page you are looking for does not exist." />
      <section className="pt-32 pb-20 text-center px-4">
        <h1 className="text-6xl font-bold text-nbe-dark">404</h1>
        <p className="text-gray-600 mt-4 text-lg">Page not found</p>
        <Link
          to="/"
          className="inline-block mt-8 px-8 py-3 bg-nbe-green text-white rounded-lg font-semibold hover:bg-green-800 transition"
        >
          Back to Home
        </Link>
      </section>
    </>
  );
}
