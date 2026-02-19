
import heroImage from '../assets/images/hero.jpg'
import aboutImage from '../assets/images/john-doe-about.jpg'
import '../assets/styles/Home.css'

function Home() {
  return (
    <div>

      <div
        className="hero"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="hero-content">
          <h1>Bonjour, je suis John Doe</h1>
          <p>Développeur web fullstack</p>
          <button className="btn btn-danger">En savoir plus</button>
        </div>
      </div>

      <section className="about-section container mt-5">
        <div className="row d-flex align-items-start">
        <h3 className mb-3>À propos</h3>
        <hr className="border-primary border-3 opacity-100" />
        
          <div className="col-md-6 d-flex flex-column">
            <img src={aboutImage} alt="À propos" className="img-fluid rounded mb-3" />
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>

        <div className="col-md-6 d-flex flex-column">
        <h3>Compétences</h3>
        <hr className="border-primary border-3 opacity-100" />  
        <div className="mb-3">
        <div>HTML</div>
        <div className="progress">
        <div className="progress-bar bg-danger" style={{ width: "90%" }}>90%</div>
        </div>
        </div>

        <div className="mb-3">
      <div>CSS</div>
      <div className="progress">
      <div className="progress-bar bg-info" style={{ width: "80%" }}>80%</div>
      </div>
      </div>
      <div className="mb-3">
      <div>JavaScript</div>
      <div className="progress">
      <div className="progress-bar bg-warning" style={{ width: "70%" }}>70%</div>
      </div>
      </div>

  <div className="mb-3">
    <div>PHP</div>
    <div className="progress">
      <div className="progress-bar bg-success" style={{ width: "60%" }}>60%</div>
    </div>
  </div>

  <div className="mb-3">
    <div>React</div>
    <div className="progress">
      <div className="progress-bar bg-primary" style={{ width: "50%" }}>50%</div>
    </div>
  </div>
</div>

        </div>
      </section>

    </div>
  )
}

export default Home