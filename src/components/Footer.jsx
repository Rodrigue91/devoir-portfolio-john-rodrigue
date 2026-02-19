import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer bg-dark text-white pt-5 pb-3">
      <div className="container">
        <div className="row text-start">

          {/* COLONNE 1 */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">John Doe</h5>
            <p>
              40 rue Laure Diebold<br />
              69009 Lyon, France<br />
              10 20 30 40 50<br />
              John.doe@gmail.com
            </p>
            <div className="social-icons mt-3">
              <a href="https://github.com/" target="_blank" rel="noreferrer"><FaGithub className="me-2" /></a>
              <a href="https://twitter.com/" target="_blank" rel="noreferrer"><FaTwitter className="me-2" /></a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer"><FaLinkedin className="me-2" /></a>
            </div>
          </div>

          {/* COLONNE 2 */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Liens utiles</h5>
            <ul className="list-unstyled">
              <li><Link to="/">Accueil</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/contact">Me contacter</Link></li>
              <li><Link to="/mentions-legales">Mentions légales</Link></li>
            </ul>
          </div>

          {/* COLONNE 3 */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold">Mes dernières réalisations</h5>
            <ul className="list-unstyled">
              <li><Link to="/projets/fresh-food">Fresh Food</Link></li>
              <li><Link to="/projets/restaurant-akira">Restaurant Akira</Link></li>
              <li><Link to="/projets/espace-bien-etre">Espace bien-être</Link></li>
              <li><Link to="/projets/seo">SEO</Link></li>
              <li><Link to="/projets/api">Création d’une API</Link></li>
              <li><Link to="/projets/maquette">Maquette d’un site</Link></li>
            </ul>
          </div>

        </div>

        <div className="text-center mt-4">
          <small>&copy; 2026 John Doe. Tous droits réservés.</small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;