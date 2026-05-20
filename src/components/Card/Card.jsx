import React from "react";
import Chip from "@mui/material/Chip";
import styles from "./Card.module.css";

function Card({ image, title, count, countLabel }) {
  return (
    <div className={styles.cardWrapper}>
      <div className={styles.card}>
        <div className={styles.imageWrapper}>
          <img src={image} alt={title} className={styles.cardImage} />
        </div>

        <div className={styles.cardContent}>
          <Chip
            label={`${count} ${countLabel}`}
            className={styles.chip}
            size="small"
          />
        </div>
      </div>

      <p className={styles.cardTitle}>{title}</p>
    </div>
  );
}

export default Card;