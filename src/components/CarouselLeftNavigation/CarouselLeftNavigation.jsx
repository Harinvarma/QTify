import React from "react";
import styles from "./CarouselLeftNavigation.module.css";

function CarouselLeftNavigation() {
  return (
    <button className={styles.leftButton} aria-label="Previous slide">
      <span className={styles.leftArrow}></span>
    </button>
  );
}

export default CarouselLeftNavigation;