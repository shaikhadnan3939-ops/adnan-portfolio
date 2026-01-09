import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="hero-inner">
        <h1>
          Hi, I’m <span className="accent">Adnan Shaikh</span>
        </h1>

        <p className="hero-subtitle">
          Software Engineering graduate pursuing a Master’s in Software
          Engineering & Digital Transformation in France.
        </p>

        <div className="hero-actions">
          <button
            className="primary-btn"
            onClick={() => navigate("/projects")}
          >
            View Projects
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/experience")}
          >
            Experience
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
