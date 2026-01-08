import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import About from "./components/About";
import Contact from "./components/Contact";

function App() {
  return (
    <main
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "3rem 2rem",
      }}
    >
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </main>
  );
}

export default App;