import { useState } from 'react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const { name, email, phone, message } = formData

    const whatsappMessage = `Hello Quality Tuition,

I am writing to inquire about your tutoring services. Please find my details below:

*Name:* ${name || 'Not provided'}
*Email:* ${email || 'Not provided'}
*Phone:* ${phone || 'Not provided'}
*Message:* ${message || 'No additional message'}

Looking forward to hearing from you.

Best regards,
${name || 'Prospective Student/Parent'}`

    const encodedMessage = encodeURIComponent(whatsappMessage)
    const whatsappURL = `https://wa.me/919354655828?text=${encodedMessage}`
    window.open(whatsappURL, '_blank')
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-title">
          <h2>Contact Us</h2>
          <p>Ready to start your learning journey? Get in touch with us today!</p>
        </div>
        <div className="contact-content">
          <div className="contact-info">
            <h3>Get In Touch</h3>
            <p>
              Have questions about our programs? Need help choosing the right tutoring
              plan? We're here to help! Reach out to us and our team will get back to
              you within 24 hours.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <i className="fas fa-phone"></i>
                <span>+91-9354655828</span>
              </div>
              <div className="contact-item">
                <i className="fab fa-whatsapp"></i>
                <span>+91-9354655828</span>
              </div>
              <div className="contact-item">
                <i className="fas fa-envelope"></i>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=sehrawatrahul0001.rs@gmail.com&su=New%20Inquiry" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>sehrawatrahul0001.rs@gmail.com</a>
              </div>
              <div className="contact-item">
                <i className="fas fa-map-marker-alt"></i>
                <span>Near Girls Primary School, Bakkarwala, West Delhi, 110041</span>
              </div>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="How can we help you?"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn" style={{
              width: '100%',
              background: '#25D366',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onMouseEnter={(e) => e.target.style.background = '#128C7E'}
            onMouseLeave={(e) => e.target.style.background = '#25D366'}>
              <i className="fab fa-whatsapp" style={{ marginRight: '8px' }}></i>
              Send WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
