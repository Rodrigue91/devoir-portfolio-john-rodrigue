import "../assets/styles/Portfolio.css";
import portfolioData from "../data/portfolioData";

function Portfolio() {
  return (
    <div className="portfolio-page">

      {/* BANNIÈRE */}
      <div className="portfolio-hero"></div>

      {/* TITRE */}
      <div className="portfolio-header">
        <h1>Portfolio</h1>
        <p>Voici quelques-unes de mes réalisations</p>
        <hr className="blue-line" />
      </div>

      {/* GRID PROJETS */}
      <div className="portfolio-grid">
        {portfolioData.map((project, index) => (
          <div className="portfolio-card" key={index}>
            <img src={project.image} alt={project.title} />
            <h2>{project.title}</h2>
            <p>{project.description}</p>

            {/* BOUTON */}
            <button className="btn-view">Voir le site</button>

            {/* RECTANGLE TECH */}
            <div className="tech-tag">{project.tech}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Portfolio;