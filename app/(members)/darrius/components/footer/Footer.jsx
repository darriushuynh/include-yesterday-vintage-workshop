import styles from "./Footer.module.scss";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { GoHome } from "react-icons/go";
import { IoLogoVenmo } from "react-icons/io5";

export default function Footer() {
  return (
    <footer className={styles.footer}>
    <img src="/team/darrius/washiTape.png" alt="washi Tape" className ={styles.tape}/>

      <section className={styles.icons}>
        <a
          href="/"
          //target="_blank"
          rel="noopener noreferrer"
        >
          <GoHome style={{ fontSize: "40px" }} />
        </a>
        <a
          href="https://www.linkedin.com/in/darriushuynh/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin style={{ fontSize: "40px" }} />
        </a>
        <a href="mailto:dahhuynh@ucdavis.edu">
          <MdEmail style={{ fontSize: "40px" }} />
        </a>

        <a
          href="https://venmo.com/u/Darrius-Huynh?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZnRzaAOMmtNleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAadop-7ZxydH_P-KVqpg_Kk-WchcDrZuIbzRagVhUrjbbVIf8eAqaOI3W_Ydug_aem__l2VmfW1hW1UFR33hRWg5A"
          target="_blank"
          rel="noopener noreferrer"
        >
          <IoLogoVenmo style={{ fontSize: "40px" }} />
        </a>
      </section>

      <section className={styles.copyright}>
        <p>Darrius Huynh 2026</p>
      </section>
    </footer>
  );
}
