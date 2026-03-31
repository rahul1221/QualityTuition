import logo from '../assets/logo.png'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <img src={logo} alt="Quality Tuition" style={{ height: '50px', marginBottom: '1rem' }} />
          <p>
            Empowering students with quality education and personalized learning
            experiences since 2020.
          </p>
          <div className="social-links">
            <a href="https://www.instagram.com/quality.tuition/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="https://www.youtube.com/@quality.tuition" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
          </div>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#contact">Contact Us</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Our Services</h4>
          <ul className="footer-links">
            <li><a href="#services">Online Classes</a></li>
            <li><a href="#services">One-on-One Tutoring</a></li>
            <li><a href="#services">Subject Coaching</a></li>
            <li><a href="#services">Exam Preparation</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact Info</h4>
          <p><i className="fas fa-phone"></i> +91-9354655828</p>
          <p><i className="fas fa-envelope"></i> <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sehrawatrahul0001.rs@gmail.com&su=New%20Inquiry" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>sehrawatrahul0001.rs@gmail.com</a></p>
          <p><i className="fas fa-map-marker-alt"></i> Near Girls Primary School, Bakkarwala, West Delhi, 110041</p>
          <p><i className="fas fa-clock"></i> Mon - Sat: 9:00 AM - 8:00 PM</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Quality Tuition. All Rights Reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
