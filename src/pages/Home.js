import profile from "../assets/profile.JPG";
function Home() {
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-text">
          <h1>Hello, I am Hari Thathineni</h1>
          <p>
            I am a student interested in web development, React, software
            design, and creating useful digital projects.
          </p>
        </div>

        <div className="profile-box">
          <img src={profile} alt="Profile" className="profile-img" />
        </div>
      </section>

      <section className="section">
        <h2>About Me</h2>
        <p>
          I am a passionate learner who enjoys building web applications and
          improving my technical skills through practical assignments and
          projects. This portfolio presents my coursework projects and skills.
        </p>
      </section>

      <section className="section">
        <h2>Research Interests</h2>
        <p>
          My research interests include web development, data analytics,
          artificial intelligence, machine learning, and software engineering.
        </p>
      </section>

      <section className="section">
        <h2>Personal Details</h2>
        <div className="details-card">
          <p><strong>Name:</strong> Hari Pranav Thathineni</p>
          <p><strong>Phone:</strong> +91 8977535582</p>
          <p><strong>Personal Email:</strong> thathinenihari@gmail.com</p>
          <p><strong>College Email:</strong> se23ucse077@mahindrauniversity.edu.in</p>
        </div>
      </section>

      <section className="section">
        <h2>Skills</h2>
        <div className="skills">
          <span>React</span>
          <span>JavaScript</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>GitHub</span>
          <span>Python</span>
          <span>Java</span>
        </div>
      </section>
    </div>
  );
}

export default Home;