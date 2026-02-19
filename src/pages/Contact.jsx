import React from "react";

function Contact() {
  return (
    <div className="container my-5">

      {/* Titre */}
      <h1 className="text-center mb-3">Contact</h1>
      <p className="text-center">
        Pour me contacter en vue d’un entretien ou d’une future collaboration,
        merci de remplir le formulaire de contact.
      </p>

      <hr className="border-primary border-3 opacity-100 w-25 mx-auto mb-5" />

      <div className="row">

        {/* COLONNE GAUCHE */}
        <div className="col-md-6">

          <h3>Formulaire de contact</h3>
          <hr className="border-primary border-3 opacity-100" />

          <form>

            <div className="mb-3">
              <label className="form-label">Votre nom</label>
              <input type="text" className="form-control" />
            </div>

            <div className="mb-3">
              <label className="form-label">Votre adresse mail</label>
              <input type="email" className="form-control" />
            </div>

            <div className="mb-3">
              <label className="form-label">Votre numéro de téléphone</label>
              <input type="tel" className="form-control" />
            </div>

            <div className="mb-3">
              <label className="form-label">Sujet</label>
              <input type="text" className="form-control" />
            </div>

            <div className="mb-3">
              <label className="form-label">Votre message</label>
              <textarea className="form-control" rows="5"></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              Envoyer
            </button>

          </form>
        </div>

        {/* COLONNE DROITE */}
        <div className="col-md-6">

          <h3>Mes coordonnées</h3>
          <hr className="border-primary border-3 opacity-100" />
            
              <p><i className="bi bi-person-fill me-2"></i>John Doe</p>
              <p><i className="bi bi-geo-alt-fill me-2"></i>40 rue Laure Diebold</p>
              <p><i className="bi bi-map-fill me-2"></i>69009 Lyon, France</p>
              <p><i className="bi bi-telephone-fill me-2"></i>10 20 30 40 50</p>
              <p><i className="bi bi-envelope-fill me-2"></i>John.doe@gmail.com</p>
              
                {/* GOOGLE MAP */}
              <div className="mt-5">
               <iframe
               title="Google Map"
               src="https://www.google.com/maps?q=40+rue+Laure+Diebold+69009+Lyon&output=embed"
               width="100%"
               height="300"
               style={{ border: 0 }}
               allowFullScreen=""
               loading="lazy"
               >
               </iframe>
              </div>
            </div>
       </div>
      </div>
  );
}

export default Contact;