import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import styles from "./tarify.module.scss";

import econom from "../../assets/images/png/Эконом.png";
import comfort from "../../assets/images/png/Комфорт.png";
import comfortPlus from "../../assets/images/png/Комфорт +.png";
import business from "../../assets/images/png/Бизнес.png";
import miniven from "../../assets/images/png/Минивэн.png";
import dostavka from "../../assets/images/png/Доставка.png";
import gruzovoi from "../../assets/images/png/Грузовой.png";
import vmeste from "../../assets/images/png/Вместе.png";

import next from "../../assets/images/svg/next.svg";
import prev from "../../assets/images/svg/prev.svg";

const Tarify = () => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const cartCar = [
    { id: 1, marka: "Доставка", cart: dostavka },
    { id: 2, marka: "Грузовой", cart: gruzovoi },
    { id: 3, marka: "Вместе", cart: vmeste },
    { id: 4, marka: "Эконом", cart: econom },
    { id: 5, marka: "Комфорт", cart: comfort },
    { id: 6, marka: "Комфорт+", cart: comfortPlus },
    { id: 7, marka: "Бизнес", cart: business },
    { id: 8, marka: "Минивэн", cart: miniven },
  ];

  return (
    <div className={styles.tarify}>
      <p className={styles.title}>
        Выбирайте и подключайте удобный <br /> тариф для работы
        <div className={styles.sliderWrapper}>
          <button
            className={styles.customPrev}
            onClick={() => swiperRef.current.slidePrev()}>
            <img src={prev} alt="prev" />
          </button>

          <Swiper
            modules={[Navigation]}
            loop={true}
            slidesPerView={1}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className={styles.swiper}>
            {cartCar.map((item) => (
              <SwiperSlide key={item.id}>
                <img
                  src={item.cart}
                  alt={item.marka}
                  className={styles.image}
                />
              </SwiperSlide>
            ))}
        <div className={styles.buttons}>
          {cartCar.map((item, index) => (
            <p
              key={item.id}
              onClick={() => swiperRef.current.slideToLoop(index)}
              className={`${styles.btn} ${
                activeIndex === index ? styles.btnactive : ""
              }`}>
              {item.marka}
            </p>
          ))}
        </div>
          </Swiper>

          <button
            className={styles.customNext}
            onClick={() => swiperRef.current.slideNext()}>
            <img src={next} alt="next" />
          </button>
        </div>
        <button className={styles.cta}>Оставить заявку</button>
      </p>
    </div>
  );
};

export default Tarify;
