import logo from '../assets/logo.png'

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <div className="hero-text fade-in-up">
          <h1>
            Empowering Students with <span>Quality Education</span>
          </h1>
          <p>
            Unlock your potential with personalized online tutoring. Our expert educators
            provide one-on-one guidance to help you achieve academic excellence in every subject.
          </p>
          <div>
            <a href="#contact" className="btn">Enroll Now</a>
            <a href="#services" className="btn btn-outline">Learn More</a>
          </div>
        </div>
        <div className="hero-image">
          <img src={logo} alt="Quality Tuition" className="hero-logo" />
        </div>
      </div>
    </section>
  )
}

export default Hero
