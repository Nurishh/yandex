import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
// import BankGallery from "./grrr";
// import ControlledSwiper from "./grrrrtwo";

import styles from "./Bank.module.scss";
import mbankOnoi from "../../assets/images/png/MbankOnoi.png";
import mbankUmay from "../../assets/images/png/MbankUmay.png";
import mbank from "../../assets/images/png/Mbank.png";
import megapey from "../../assets/images/png/megapey.png";
import namba from "../../assets/images/png/Namba.png";
import onoi from "../../assets/images/png/Onoi.png";
import terminal from "../../assets/images/png/Terminal.png";

// import SimpleSwiper from "../tarify/SimpleSwiper";

export default function Bank() {
  const banks = [
    { id: 1, image: mbankOnoi, name: "Мбанк Оной" },
    { id: 2, image: mbankUmay, name: "Мбанк Умай" },
    { id: 3, image: mbank, name: "Мбанк" },
    { id: 4, image: megapey, name: "Мегапей" },
    { id: 5, image: namba, name: "Намба" },
    { id: 6, image: onoi, name: "Оной" },
    { id: 7, image: terminal, name: "Терминал" },
  ];

  return (
    <div className={styles.bank}>
      <p className={styles.sposob}>Способы пополнения</p>
      <p className={styles.text}>
        Вы можете пополнить свой баланс в приложении Яндекс Про <br />
        через следующие платежные системы</p>

      <div className={styles.swipperee}>
        <Swiper
          modules={[Pagination, Navigation, Autoplay]}
          spaceBetween={2}
          slidesPerView={2}
          pagination={{ clickable: true }}
          navigation={false}
          autoplay={{ delay: 1500 }}
          loop={true}
          centeredSlides={true }>
          {banks.map((bank, index) => (
            <SwiperSlide key={bank.id} virtualIndex={index}>
              <img src={bank.image} alt={bank.name} className={styles.image} />
            </SwiperSlide>
          ))}
          
        </Swiper>
      </div>

      {/* <SimpleSwiper /> */}
      {/* <BankGallery /> */}
      {/* <ControlledSwiper /> */}
    </div>
  );
}
