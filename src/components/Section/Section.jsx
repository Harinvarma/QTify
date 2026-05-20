import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Card from "../Card/Card";
import Carousel from "../Carousel/Carousel";
import styles from "./Section.module.css";

function Section({
  title,
  endpoint,
  type = "album",
  showTabs = false,
  showToggle = true,
}) {
  const [data, setData] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedTab, setSelectedTab] = useState("all");
  const [showAll, setShowAll] = useState(false);

  const fetchData = async () => {
    try {
      const response = await axios.get(endpoint);
      setData(response.data);
    } catch (error) {
      console.error(`Error fetching ${title}:`, error);
    }
  };

  const fetchGenres = async () => {
    try {
      const response = await axios.get(
        "https://qtify-backend.labs.crio.do/genres"
      );

      setGenres([{ key: "all", label: "All" }, ...response.data.data]);
    } catch (error) {
      console.error("Error fetching genres:", error);
    }
  };

  useEffect(() => {
    fetchData();

    if (showTabs) {
      fetchGenres();
    }
  }, [endpoint, showTabs]);

  const filteredData = useMemo(() => {
    if (!showTabs || selectedTab === "all") {
      return data;
    }

    return data.filter((item) => item.genre.key === selectedTab);
  }, [data, selectedTab, showTabs]);

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  const renderCard = (item) => (
    <Card
      image={item.image}
      title={item.title}
      count={type === "song" ? item.likes : item.follows}
      countLabel={type === "song" ? "Likes" : "Follows"}
    />
  );

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2>{title}</h2>

        {showToggle && (
          <button
            className={styles.toggleButton}
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? "Collapse" : "Show all"}
          </button>
        )}
      </div>

      {showTabs && (
        <div className={styles.tabsWrapper}>
          <Tabs
            value={selectedTab}
            onChange={handleTabChange}
            TabIndicatorProps={{
              className: styles.tabIndicator,
            }}
            className={styles.tabs}
          >
            {genres.map((genre) => (
              <Tab
                key={genre.key}
                value={genre.key}
                label={genre.label}
                className={styles.tab}
              />
            ))}
          </Tabs>
        </div>
      )}

      {showToggle && showAll ? (
        <div className={styles.grid}>
          {filteredData.map((item) => (
            <Card
              key={item.id}
              image={item.image}
              title={item.title}
              count={type === "song" ? item.likes : item.follows}
              countLabel={type === "song" ? "Likes" : "Follows"}
            />
          ))}
        </div>
      ) : (
        <Carousel
          key={selectedTab}
          data={filteredData}
          renderComponent={renderCard}
        />
      )}
    </section>
  );
}

export default Section;