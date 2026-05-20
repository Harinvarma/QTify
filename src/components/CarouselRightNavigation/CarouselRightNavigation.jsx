import React from "react";
import styles from "./CarouselRightNavigation.module.css";

function CarouselRightNavigation() {
  return (
    <button className={styles.rightButton} aria-label="Next slide">
      <span className={styles.rightArrow}></span>
    </button>
  );
}

export default CarouselRightNavigation;