function Services() {
  const services = [
    {
      icon: 'fa-video',
      title: 'Online Classes',
      description: 'Live and recorded sessions with interactive whiteboards, screen sharing, and real-time collaboration for an immersive learning experience.'
    },
    {
      icon: 'fa-user',
      title: 'One-on-One Tutoring',
      description: 'Personalized attention with dedicated tutors who adapt their teaching methods to match your child\'s learning style and pace.'
    },
    {
      icon: 'fa-flask',
      title: 'Subject Coaching',
      description: 'Expert coaching in Math, Science, English, Physics, Chemistry, Biology, and more. Comprehensive coverage of all board curricula.'
    },
    {
      icon: 'fa-file-alt',
      title: 'Exam Preparation',
      description: 'Targeted preparation for Board Exams, JEE, NEET, and competitive exams with mock tests, previous year papers, and revision modules.'
    },
    {
      icon: 'fa-child',
      title: 'Skill Development',
      description: 'Beyond academics - building critical thinking, problem-solving, and study skills that prepare students for lifelong success.'
    },
    {
      icon: 'fa-headset',
      title: 'Homework Support',
      description: 'Step-by-step guidance for homework and assignments, helping students understand concepts while building independent problem-solving skills.'
    }
  ]

  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="section-title">
          <h2>Our Services</h2>
          <p>Comprehensive tutoring solutions designed to help every student reach their full potential</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">
                <i className={`fas ${service.icon}`}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
