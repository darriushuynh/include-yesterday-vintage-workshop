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
            <p>
              I am interested in finding the niche between computer science and biology.
              <br /> Whether it be in ecology or bioinformatics, I aim to create a meaningful impact with my work.            </p>
          </article>
        </section>

        <section className={styles.picture}>
          <div className={styles.wholePfp}>
            <img src="/team/darrius/darrius.jpg" alt="Darrius Profile Picture" className ={styles.pfp}/>
            <img src="/team/darrius/maskingTape.png" alt="Masking tape" className={styles.maskingTapeOne} />
            <img src="/team/darrius/maskingTape3.png" alt="Masking tape Two" className={styles.maskingTapeTwo} />
            </div>
        </section>
      </section>
    </main>
  );
}
