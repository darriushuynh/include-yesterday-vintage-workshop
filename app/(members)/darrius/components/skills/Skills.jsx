import styles from "./Skills.module.scss";

export default function Skills() {
  return (
    <main id="skills" className={styles.main}>
      <img src="/team/darrius/paperEdge.png" alt="Paper Edge" className ={styles.edge}/>
      <img src="/team/darrius/clubPenguin.png" alt="Club Penguin" className={styles.penguin} />

      <section className={styles.picture}>
          <div className={styles.skillsBox}>
            <img src="/team/darrius/cutoutS.png" alt="Cutout S" className ={styles.letterS}/>
            <img src="/team/darrius/cutoutK.png" alt="Cutout K" className={styles.letterK} />
            <img src="/team/darrius/cutoutI.png" alt="Cutout I" className={styles.letterI} />
            <img src="/team/darrius/cutoutL.png" alt="Cutout L" className={styles.letterL} />
            <img src="/team/darrius/cutoutL2.png" alt="Cutout L Two" className={styles.letterL2} />
            <img src="/team/darrius/cutoutS2.png" alt="Cutout S Two" className={styles.letterS2} />
        </div>
      </section>

      <section className={styles.title}>
        {/*<h1>Skills</h1>*/}
      </section>

      <section className={styles.content}>
        <section className={styles.item}>
          <h2>Java</h2>
          <p>4 Years of Experience</p>
        </section>

        <section className={styles.item}>
          <h2>C++</h2>
          <p>2 Years of Experience</p>
        </section>

        <section className={styles.item}>
          <h2>Lua</h2>
          <p>1.5 Years of Experience</p>
        </section>

        <section className={styles.item}>
          <h2>Python</h2>
          <p>1 Year of Experience</p>
        </section>
      </section>
    
      <img src="/team/darrius/rippedPaper3.png" alt="Paper Edge2" className={styles.edgeTwo} />
    </main>
  );
}
