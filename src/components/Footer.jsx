import styles from "./Footer.module.scss";

function Footer() {
  return (
    <footer
      className={`${styles.footer} d-flex flex-row align-items-center justify-content-center p-20`}
    >
      <p>
        Learning project started in 2022.{" "}
        <a href="https://github.com/stephane-boulanger/cookchef">Source on GitHub</a>
      </p>
    </footer>
  );
}

export default Footer;
