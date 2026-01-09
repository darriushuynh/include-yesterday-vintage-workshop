//replace all instances of "name" with your actual name!
//this is where you will be implementing the about page, most of your work is done in the about component

import styles from "./page.module.scss";
import NavBar from "./components/navbar/Navbar.jsx";
import About from "./components/about/About";
import Skills from "./components/skills/Skills.jsx";
import EventCard from "./components/eventCard/eventCard.jsx";
import Footer from "./components/footer/Footer.jsx";
//import form from "./components/form/form.jsx";

const projects = ["Turtle", "Thin Ice"];
const images = ["/team/darrius/turtle.png", "/team/darrius/thinIce.png"];
const descriptions = [
  "Turtle was an independent project to introduce me to Python via a storytale drawing activity.",
  "Thin Ice is a single player game that replicates a Club Penguin minigame.",
];

const projectsRowTwo = ["Sustainable Horticulture", "Summer Coding Class"];
const imagesRowTwo = ["/team/darrius/susHort.jpg", "/team/darrius/LuaLab.png"];
const descriptionsTwo = [
  "I am working as a Sustainable Horticulture Inter at the UC Davis Arboretum, where I maintain gardens, analyze human-environment interactions, and design future gardens.",
  "Over the past summer, I was to create and teach coding concepts to middle schoolers.",
];

export default function Darrius() {
  return (
    <main>
      <NavBar />
      <About />
      <Skills />
      <section id="projects" className={styles.eventCard}>
        <section className={styles.title}>
          <h1>Projects</h1>
        </section>

        <div className={styles.card}>
          {projects.map((project, index) => {
            return (
              <div key={index}>
                <EventCard
                  imageUrl={images[index]}
                  title={project}
                  description={descriptions[index]}
                ></EventCard>
              </div>
            );
          })}
        </div>

        <div className={styles.card}>
          {projectsRowTwo.map((project, index) => {
            return (
              <div key={index}>
                <EventCard
                  imageUrl={imagesRowTwo[index]}
                  title={project}
                  description={descriptionsTwo[index]}
                ></EventCard>
              </div>
            );
          })}
        </div>
      </section>
      <Footer />
    </main>
  );
}
