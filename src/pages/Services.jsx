import "../assets/styles/Services.css"; 

function Services() {
  return (
    <div className="services-page">
      {/* BANNIÈRE */}
      <div className="services-hero"></div>
      <div className="services-hero-overlay">
          <h1>Mon offre de services</h1>
      </div>
      {/* TEXTE INTRO */}
      <div className="services-intro">
        <p>Voici les prestations sur lesquelles je peux intervenir</p>
        <hr className="blue-line" />
      </div>

      {/* BLOCS DE SERVICES */}
      <div className="services-grid">
        {/* UX / Design */}
        <div className="service-card">
          
          <h2><i className="bi bi-brush"></i> UX / Design</h2>
          <p>L'UX Design est une discipline qui consiste à concevoir des produits (sites web, applications mobiles, logiciels, objets connectés, etc.) en plaçant l'utilisateur au centre des préoccupations. Lobjectif est de rendre l'expérience utilisateur la plus fluide et agréable possible.</p>
        </div>

        {/* Développement Web */}
        <div className="service-card">
          <h2> <i class="bi bi-code-slash"></i> Développement Web</h2>
          <p>Le développement de sites web consiste à créer des sites internet en utilisant des langages de programmation (HTML, CSS, JavaScript, PHP, etc.) et des frameworks (Bootstrap, React, Angular, etc.).</p>
        </div>

        {/* Référencement */}
        <div className="service-card">
          <h2> <i className="bi bi-search"></i> Référencement SEO</h2>
          <p>Le référencement naturel (SEO) est une technique qui consiste à optimiser un site web pour le faire remonter dans les résultats des moteurs de recherche (Google, Bing, Yahoo, etc.). L'objectif est d'attirer un maximum de visiteurs qualifiés sur le site.</p>
        </div>
      </div>
    </div>
  );
}

export default Services;
