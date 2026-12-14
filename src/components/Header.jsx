import styles from "./Header.module.scss";
import cookchef from "../assets/styles/images/cookchef.png"; // Importing the logo

function Header() {
  return (
    <header className={`${styles.header} d-flex flex-row align-items-center`}>
      <img src={cookchef} alt="Cookchef logo" />
    </header>
  );
}

export default Header;
