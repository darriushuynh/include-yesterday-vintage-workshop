import styles from "include-yesterday-vintage-workshop\app\(members)\darrius\components\form\form.scss";

export default function email() {
  return (
    <main id="skills" className={styles.main}>
      <section className={styles.title}>
        <h1>Skills</h1>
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
    </main>
  );
}
