// React Projects Component

const projectsData = [
  {
    id: 1,
    title: "Programming Journey",
    description: "A free website to help beginners learn programming step by step. Covers Python, C, and basic algorithms with exercises and explanations. Built with HTML and CSS.",
    technologies: ["HTML", "CSS", "JavaScript"],
    link: "https://ayaelfatihi.github.io/site-web-programming-jounery-/",
    image: "images/project-website.jpeg",
    linkLabel: "Visit Website"
  },
  {
    id: 2,
    title: "Demon Slayer Game (C++ / SFML)",
    description: "A 2D game inspired by the Demon Slayer anime, built in C++ using the SFML library. Features a main menu, navigation with keyboard and mouse, settings, and game controls.",
    technologies: ["C++", "SFML"],
    link: "https://github.com/ayaelfatihi/DemonSlayer_GAME.git",
    image: "images/project-game.jpeg",
    linkLabel: "View on GitHub"
  }
];

// Component 1 — Tag
function ProjectTag({ name }) {
  return <span className="tag">{name}</span>;
}

// Component 2 — ProjectCard
function ProjectCard({ title, description, technologies, link, image, linkLabel }) {
  return (
    <div className="project-card">
      <img src={image} alt={title} className="project-img" />
      <div className="project-card-body">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="project-tags">
          {technologies.map((tech, i) => (
            <ProjectTag key={i} name={tech} />
          ))}
        </div>
        <a className="project-link" href={link} target="_blank" rel="noreferrer">
          {linkLabel} →
        </a>
      </div>
    </div>
  );
}

// Component 3 — ProjectsList
function ProjectsList() {
  return (
    <div className="projects-grid">
      {projectsData.map(project => (
        <ProjectCard
          key={project.id}
          title={project.title}
          description={project.description}
          technologies={project.technologies}
          link={project.link}
          image={project.image}
          linkLabel={project.linkLabel}
        />
      ))}
    </div>
  );
}

const projectsRoot = document.getElementById('projects-root');
if (projectsRoot) {
  ReactDOM.render(<ProjectsList />, projectsRoot);
}
