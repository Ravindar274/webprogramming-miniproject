import styles from "../styles/Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <h1>Welcome to My Blog</h1>
      <p>Thoughts on React, TypeScript, and Web Development</p>
    </section>
  );
}
