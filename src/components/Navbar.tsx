import styles from "../styles/Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <h2 className={styles.logo}>MyBlog</h2>
      <ul className={styles.menu}>
        <li>Home</li>
        <li>Posts</li>
        <li>About</li>
      </ul>
    </nav>
  );
}
