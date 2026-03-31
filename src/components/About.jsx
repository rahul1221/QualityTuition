import logo from '../assets/logo.png'

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-title">
          <h2>About Us</h2>
          <p>Dedicated to nurturing young minds and building strong foundations for lifelong learning</p>
        </div>
        <div className="about-content">
          <div className="about-text">
            <h3>Welcome to Quality Tuition</h3>
            <p>
              At Quality Tuition, we believe that every student deserves access to quality
              education. Founded with a passion for helping students succeed, we provide
              comprehensive online tutoring services tailored to meet each student's unique
              learning needs.
            </p>
            <p>
              Our experienced educators use innovative teaching methods to make complex
              concepts simple and engaging. We focus not just on improving grades, but on
              building confidence and a genuine love for learning.
            </p>
            <h3>Why Choose Us?</h3>
            <div className="about-features">
              <div className="feature-item">
                <i className="fas fa-check-circle"></i>
                <span>Expert Tutors</span>
              </div>
              <div className="feature-item">
                <i className="fas fa-check-circle"></i>
                <span>Personalized Learning</span>
              </div>
              <div className="feature-item">
                <i className="fas fa-check-circle"></i>
                <span>Flexible Scheduling</span>
              </div>
              <div className="feature-item">
                <i className="fas fa-check-circle"></i>
                <span>Affordable Pricing</span>
              </div>
              <div className="feature-item">
                <i className="fas fa-check-circle"></i>
                <span>Progress Tracking</span>
              </div>
              <div className="feature-item">
                <i className="fas fa-check-circle"></i>
                <span>24/7 Support</span>
              </div>
            </div>
          </div>
          <div className="about-image">
            <img src={logo} alt="Quality Tuition" className="about-logo" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
