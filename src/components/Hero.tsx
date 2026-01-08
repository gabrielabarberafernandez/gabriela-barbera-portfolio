import profile from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section
      style={{
        display: "flex",
        alignItems: "center",
        gap: "3rem",
        marginBottom: "5rem",
      }}
    >
      <div style={{ flex: 1 }}>
        <h1 style={{ fontWeight: 700 }}>Gabriela Barbera</h1>
        <h2 style={{ color: "#555", fontWeight: 400 }}>
         Junior Fullstack Developer
        </h2>

        <p>
          I build real, functional and secure web applications using React,
          TypeScript, Node.js and MongoDB.
        </p>
        <p style={{ color: "#555" }}>
          Currently focused on fullstack development and open to junior opportunities.
        </p>
      </div>

      <img
        src={profile}
        alt="Gabriela Barbera"
        style={{
          width: "220px",
          height: "220px",
          borderRadius: "50%",
          objectFit: "cover",
        }}
      />
    </section>
  );
}