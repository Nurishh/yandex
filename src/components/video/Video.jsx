import styles from "./Video.module.scss";
import video11 from "../../assets/images/png/video11.png";
import video12 from "../../assets/images/png/video12.png";
import video13 from "../../assets/images/png/video13.png";
import video21 from "../../assets/images/png/video21.png";
import video22 from "../../assets/images/png/video22.png";
import video23 from "../../assets/images/png/video23.png";

import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";


const Video = () => {
  const videoCart = {
    videoCartOne: [
      { id: 1, videos: video11 },
      { id: 2, videos: video12 },
      { id: 3, videos: video13 },
    ],
    videoCartTwise: [
      { id: 4, videos: video21 },
      { id: 5, videos: video22 },
      { id: 6, videos: video23 },
    ],
  };

  return (
    <div className={styles.video}>
      <p>Полезные видео</p>

      <div className={styles.swipperees}>
        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={50}
          slidesPerView={1}
          navigation={false}
          pagination={{ clickable: true }}>
          <SwiperSlide key={0} virtualIndex={0}>
            <div className={styles.slideContainer}>
              <img src={video11} alt="video 1" className={styles.image} />
              <img src={video12} alt="video 2" className={styles.image} />
              <img src={video13} alt="video 3" className={styles.image} />
            </div>
          </SwiperSlide>
          <SwiperSlide key={1} virtualIndex={1}>
            <div className={styles.slideContainer}>
              <img src={video21} alt="video 4" className={styles.image} />
              <img src={video22} alt="video 5" className={styles.image} />
              <img src={video23} alt="video 6" className={styles.image} />
            </div>
          </SwiperSlide>
          

          {/* {videoCart.flat().map((video, index) => (
            <SwiperSlide key={index}>
              <img src={video.videos} alt={`video ${video.id}`} />
            </SwiperSlide>
          ))} */}

          
        </Swiper>
      </div>
    </div>
  );
};

export default Video;
