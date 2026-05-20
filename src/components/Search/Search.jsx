import React from "react";
import styles from "./Search.module.css";
import searchIcon from "../../assets/searchicon.png";

function Search() {
  return (
    <div className={styles.search}>
      <input type="text" placeholder="Search a song of your choice" />
      <button className={styles.searchButton}>
        <img src={searchIcon} alt="search" />
      </button>
    </div>
  );
}

export default Search;