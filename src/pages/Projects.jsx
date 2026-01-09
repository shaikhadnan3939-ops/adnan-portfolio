import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  return (
    <div className="container">
      <h1>Projects</h1>

      <p className="text-muted" style={{ marginBottom: "40px" }}>
        A selection of projects that demonstrate my skills in frontend
        development and cloud-related concepts.
      </p>

      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export default Projects;
