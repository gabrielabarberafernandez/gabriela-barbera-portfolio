import wellnessImage from "../assets/wellness-tech.png";

export default function Projects() {
  const cardStyle = {
    padding: "1.5rem",
    borderRadius: "12px",
    backgroundColor: "#ffffff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    marginBottom: "2rem",
  };

  return (
    <section style={{ marginBottom: "4rem" }}>
      <h2>Projects</h2>

      {/* MAIN PROJECT */}
      <article style={cardStyle}>
        <h3>Wellness Hub — Fullstack Application</h3>

        <img
          src={wellnessImage}
          alt="Wellness Hub concept"
          style={{
            width: "100%",
            maxWidth: "600px",
            borderRadius: "12px",
            margin: "1rem 0",
          }}
        />

        <p>
          Fullstack wellness application that allows users to register, log in
          and manage their personal mood entries securely.
        </p>

        <p>
          Built with React and TypeScript on the frontend, and Node.js, Express
          and MongoDB on the backend. Authentication is handled using JWT, with
          protected routes and user-based data access.
        </p>

        <p>
          <strong>Tech stack:</strong> React, TypeScript, Node.js, Express,
          MongoDB, JWT
        </p>

        <p>
          <a
            href="https://github.com/gabrielabarberafernandez/wellness-hub-frontend"
            target="_blank"
            rel="noopener noreferrer"
          >
            Frontend Repository
          </a>{" "}
          |{" "}
          <a
            href="https://github.com/gabrielabarberafernandez/wellness-hub-backend"
            target="_blank"
            rel="noopener noreferrer"
          >
            Backend Repository
          </a>
        </p>
      </article>

      {/* SECONDARY PROJECTS */}
      <article style={cardStyle}>
        <h3>Card Memory</h3>
        <p>
          Memory game built with TypeScript, focusing on game logic, state
          management and clean frontend structure.
        </p>
        <a
          href="https://github.com/gabrielabarberafernandez/card-memory"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </article>

      <article style={cardStyle}>
        <h3>Mood Tracker App</h3>
        <p>
          Frontend application to track daily mood entries using JavaScript and
          localStorage.
        </p>
        <a
          href="https://github.com/gabrielabarberafernandez/mood-tracker-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </article>

      <article style={cardStyle}>
        <h3>Mindful Landing Page</h3>
        <p>
          Static landing page built with HTML and CSS, focused on mindful design
          and clean layout.
        </p>
        <a
          href="https://github.com/gabrielabarberafernandez/mindful-landing"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </article>
    </section>
  );
}