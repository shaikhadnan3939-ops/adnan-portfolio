function ProjectCard({ project }) {
  return (
    <div className="project-card">
      <span className="project-type">{project.type}</span>

      <h3>{project.title}</h3>

      <p>{project.description}</p>

      <div className="project-tech">
        {project.tech.map((tech, index) => (
          <span key={index}>{tech}</span>
        ))}
      </div>

      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className="project-link"
      >
        View on GitHub →
      </a>
    </div>
  );
}

export default ProjectCard;
