import React from "react";
import styles from "./Hero.module.css";
import headphones from "../../assets/headphones.png";

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroText}>
        <h1>100 Thousand Songs, ad-free</h1>
        <h1>Over thousands podcast episodes</h1>
      </div>

      <img
        className={styles.heroImage}
        src={headphones}
        alt="headphones"
      />
    </section>
  );
}

export default Hero;