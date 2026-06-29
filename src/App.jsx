import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ProjectList from "./pages/ProjectList";
import ProjectPreview from "./pages/ProjectPreview";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";

const basename =
  import.meta.env.BASE_URL === "/" ? undefined : import.meta.env.BASE_URL.replace(/\/$/, "");

export default function App() {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects/plots" element={<ProjectList type="plot" />} />
          <Route path="/projects/apartments" element={<ProjectList type="apartment" />} />
          <Route path="/projects/farmland" element={<ProjectList type="farmland" />} />
          <Route path="/projects/:slug/details" element={<ProjectDetail />} />
          <Route path="/projects/:slug" element={<ProjectPreview />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
