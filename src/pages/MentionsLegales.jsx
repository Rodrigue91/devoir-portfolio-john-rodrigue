import React from 'react'

function Mentions() {
  return (
    <div className="container mt-5 mb-5">
      <h2 className="text-center mb-4">Mentions légales</h2>
    
      <div className="accordion" id="accordionMentions">

        {/* ÉDITEUR DU SITE */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed custom-hover"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
            >
              Éditeur du site
            </button>
          </h2>

          <div id="collapseOne" className="accordion-collapse collapse">
            <div className="accordion-body">
              <p><i className="bi bi-person-fill me-2"></i>John Doe</p>
              <p><i className="bi bi-geo-alt-fill me-2"></i>40 rue Laure Diebold</p>
              <p><i className="bi bi-map-fill me-2"></i>69009 Lyon, France</p>
              <p><i className="bi bi-telephone-fill me-2"></i>10 20 30 40 50</p>
              <p><i className="bi bi-envelope-fill me-2"></i>John.doe@gmail.com</p>
            </div>
          </div>
        </div>

        {/* HÉBERGEUR */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed custom-hover"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
            >
              Hébergeur
            </button>
          </h2>

          <div id="collapseTwo" className="accordion-collapse collapse">
            <div className="accordion-body">
              <p><strong>alwaysdata</strong></p>
              <p>91 Rue du Faubourg Saint-Honoré, 75008 Paris</p>
              <p>
                <i className="bi bi-globe2 me-2"></i>
                <a href="https://www.alwaysdata.com" target="_blank" rel="noreferrer">
                  www.alwaysdata.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* CRÉDITS */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed custom-hover"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
            >
              Crédits
            </button>
          </h2>

          <div id="collapseThree" className="accordion-collapse collapse">
            <div className="accordion-body">
              <p>
                Ce site a été réalisé par John Doe, étudiant {" "}
                <a href='https://www.centre-europeen-formation.fr/' target='_blanck' rel='noopener noreferrer'>au Centre Européen de Formation.</a>
              </p>
              <p className='fst-italic'>
                Les images utilisées sur ce site sont libres de droits et ont été obtenues sur le site {" "}
                <a href='https://pixabay.com' target='_blank' rel='noonpener noreferrer'>Pixabay.</a>
              </p>
              <p className='fst-italic'>
                Le favicon de ce site a été fournie par {" "}
                <a href='https://www.freepik.com/icons/john-doe' target='_blank' rel='noonpener noreferrer'>John Doe Icons erstellt von Freepik - Flaticon.</a>
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Mentions