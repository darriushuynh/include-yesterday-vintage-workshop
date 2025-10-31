import styles from "./About.module.scss";

// NOTE: Don't worry too much about the structure of this file
// We'll go over React components and javascript in another workshop

// TODO: Edit this component
export default function About() {
  return (
    <main id="about" className={styles.main}>
      <section className={styles.content}>
        <section className={styles.about}>
          <article className={styles.items}>
            <span className={styles.role}>Web Developer</span>

            <h1>
              Hi, I'm <span>Darrius</span>!
            </h1>

          </article>
        </section>

        <section className={styles.picture}>
          <img src="/team/darrius/darrius.jpg" alt="Darrius Profile Picture" />
          <div className={styles.circle}></div>
        </section>
      </section>
    </main>
  );
}
