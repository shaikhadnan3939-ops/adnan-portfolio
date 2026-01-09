function About() {
  return (
    <div className="container">
      <h1>About Me</h1>

      {/* INTRO */}
      <p className="text-muted" style={{ marginBottom: "20px" }}>
        I am a Computer Science Engineering graduate currently pursuing a
        Master’s degree in Software Engineering & Digital Transformation in
        France.
      </p>

      <p style={{ marginBottom: "20px" }}>
        I have a strong interest in frontend development and cloud-related
        technologies, with a focus on building clean, responsive, and practical
        web applications. I enjoy working on real projects that help me
        understand how software systems are designed and improved in real-world
        environments.
      </p>

      {/* EDUCATION */}
      <h2 style={{ marginTop: "40px", marginBottom: "15px" }}>Education</h2>

      <p style={{ marginBottom: "15px" }}>
        <strong>Master’s in Software Engineering & Digital Transformation</strong>
        <br />
        ESIGELEC, France
        <br />
        <span className="text-muted">2025 – 2026 (Expected)</span>
      </p>

      <p>
        <strong>Bachelor’s in Computer Science Engineering</strong>
        <br />
        Parul University, India
        <br />
        <span className="text-muted">2021 – 2025</span>
      </p>

      {/* SKILLS */}
      <h2 style={{ marginTop: "40px", marginBottom: "15px" }}>Skills</h2>

      <p>
        <strong>Frontend Development</strong>
        <br />
        HTML, CSS, JavaScript, React, Responsive Web Design
      </p>

      <p style={{ marginTop: "12px" }}>
        <strong>Cloud & Tools</strong>
        <br />
        Git, GitHub, Cloud fundamentals, API usage, cost tracking concepts
      </p>

      <p style={{ marginTop: "12px" }}>
        <strong>Development Practices</strong>
        <br />
        Component-based architecture, debugging, clean and readable code
      </p>

      {/* PROJECT EXPERIENCE */}
      <h2 style={{ marginTop: "40px", marginBottom: "15px" }}>
        Project-Based Experience
      </h2>

      <p style={{ marginBottom: "20px" }}>
        I learn best through hands-on development. My projects include a
        responsive company website, a cloud cost tracking tool, and a JavaScript
        task management application. These projects helped me strengthen my
        frontend skills and gain practical exposure to cloud-related concepts.
      </p>

      {/* GOAL */}
      <h2 style={{ marginTop: "40px", marginBottom: "15px" }}>Current Goal</h2>

      <p>
        I am currently seeking an internship opportunity where I can apply my
        skills, gain industry experience, and contribute to real software
        projects while continuing to grow as a software engineer.
      </p>
    </div>
  );
}

export default About;
