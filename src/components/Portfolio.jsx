import { useEffect, useState } from "react";
import SectionTitle from "./SectionTitle.jsx";
import { portfolioFilters, sectionIntro } from "../data/siteData.js";

const STRAPI_URL = import.meta.env.VITE_API_URL;

// project-kulla image field-ai thedi, full url tharum
const imageUrl = (project) => {
  for (const value of Object.values(project)) {
    const file = Array.isArray(value) ? value[0] : value;
    if (file?.url) {
      return file.url.startsWith("http") ? file.url : `${STRAPI_URL}${file.url}`;
    }
  }
  return null;
};

export default function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${STRAPI_URL}/api/projects?populate=*`)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((json) => {
        console.log("STRAPI DATA:", json.data);
        setProjects(json.data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="portfolio">
      <SectionTitle title="portfolio" text={sectionIntro} />

      <div className="portfolio-search">
        {portfolioFilters.map((f) => (
          <button key={f}>{f}</button>
        ))}
      </div>

      {loading && <p>Loading projects...</p>}
      {error && <p>Could not load projects: {error}</p>}

      <div className="portfolio-cards">
        {projects.map((project) => {
          const src = imageUrl(project);

          return (
            <div className="portfolio-card" key={project.documentId}>
              <div className="port-card-img">
                {src ? (
                  <img src={src} alt={project.title} />
                ) : (
                  <p>Image data varala</p>
                )}
              </div>
              <div className="port-card-txt">
                <span>{project.category}</span>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}