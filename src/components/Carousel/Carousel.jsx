import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import CarouselLeftNavigation from "../CarouselLeftNavigation/CarouselLeftNavigation";
import CarouselRightNavigation from "../CarouselRightNavigation/CarouselRightNavigation";
import styles from "./Carousel.module.css";

import "swiper/css";

function Carousel({ data, renderComponent }) {
  const swiperRef = useRef(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const updateNavigationState = () => {
    const swiper = swiperRef.current;

    if (!swiper) return;

    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  useEffect(() => {
    if (swiperRef.current && data.length > 0) {
      swiperRef.current.update();
      swiperRef.current.slideTo(0);
      updateNavigationState();
    }
  }, [data]);

  return (
    <div className={styles.carouselWrapper}>
      {!isBeginning && (
        <div
          className={`${styles.navigationButton} ${styles.leftNavigation}`}
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <CarouselLeftNavigation />
        </div>
      )}

      <Swiper
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          updateNavigationState();
        }}
        onSlideChange={updateNavigationState}
        onReachBeginning={updateNavigationState}
        onReachEnd={updateNavigationState}
        observer={true}
        observeParents={true}
        watchOverflow={true}
        spaceBetween={32}
        slidesPerView={7}
        breakpoints={{
          320: {
            slidesPerView: 1,
            spaceBetween: 16,
          },
          480: {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 24,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 28,
          },
          1280: {
            slidesPerView: 7,
            spaceBetween: 32,
          },
        }}
      >
        {data.map((item) => (
          <SwiperSlide key={item.id} className={styles.slide}>
            {renderComponent(item)}
          </SwiperSlide>
        ))}
      </Swiper>

      {!isEnd && data.length > 0 && (
        <div
          className={`${styles.navigationButton} ${styles.rightNavigation}`}
          onClick={() => swiperRef.current?.slideNext()}
        >
          <CarouselRightNavigation />
        </div>
      )}
    </div>
  );
}

export default Carousel;