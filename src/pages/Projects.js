function Projects() {
  const projects = [
    
    {
      
  title: "MongoDB Hospital Lab",
  description:
    "A MongoDB lab project that creates a Hospital collection and performs insert, find, projection, update, delete, sort, limit, and skip operations.",
  tech: "MongoDB, Database Queries",
  github: "https://github.com/haripranav31/mongodb-hospital-lab2",

    },
    {
  title: "E-Commerce Product Display",
  description:
    "A simple React product catalog built using functional components, props, and the useState hook. The project displays products in reusable card components with a neat shopping-style layout.",
  tech: "React, JavaScript, CSS",
  github: "https://github.com/haripranav31/react_webpage_assgn3",
},
    
  ];

  return (
    <div className="page">
      <section className="section">
        <h1>My Projects</h1>
        <p>These are some of the projects I worked on as part of my coursework.</p>

        <div className="project-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <p>
                <strong>Technologies:</strong> {project.tech}
              </p>
              <a href={project.github} target="_blank" rel="noreferrer">
                View GitHub Repository
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Projects;