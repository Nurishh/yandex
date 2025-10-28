import styles from "./Footer.module.scss";
import appStore from "../../assets/images/svg/AppStore.svg";
import goodlePlay from "../../assets/images/svg/GooglePlay.svg";
import instagram from "../../assets/images/svg/Instagram.svg";
import instagramActive from "../../assets/images/svg/InstagramActive.svg";
import telegram from "../../assets/images/svg/Telegram.svg";
import telegramActive from "../../assets/images/svg/TelegramActive.svg";
import tikTok from "../../assets/images/svg/TikTok.svg";
import tikTokActive from "../../assets/images/svg/TikTokActive.svg";
import whatsApp from "../../assets/images/svg/WhatsApp.svg";
import whatsAppActive from "../../assets/images/svg/WhatsAppActive.svg";
import vector from "../../assets/images/svg/vect.svg";

const apps = [appStore, goodlePlay];

const socialMedia = [whatsApp, telegram, tikTok, instagram];

const socialMediaActive = [
  whatsAppActive,
  telegramActive,
  tikTokActive,
  instagramActive,
];

export function Footer() {
  return (
    <div className={styles.footer}>
      <div className={styles.div}>
        <div className={styles.apps}>
          <p>Скачайте приложение</p>
          {apps.map((app, index) => (
            <img src={app} key={index} alt="application" />
          ))}
        </div>

        <div className={styles.socialMedia}>
          {socialMedia.map((app, index) => (
            <img
              src={app}
              key={index}
              alt={app}
              className={styles.imgSocialMedia}
            />
          ))}
          {socialMediaActive.map((app, index) => (
            <img
              src={app}
              key={index}
              alt={app}
              className={styles.imgSocialMediaActive}
            />
          ))}
          <p className={styles.up}>
            Наверх <img src={vector} alt="vector" />
          </p>
        </div>
      </div>
      
      <div className={styles.endWords}>
        <p>App Store является знаком обслуживания компании Apple Inc.</p>
        <p>
          Google Play и логотип Google Play являются товарными знаками
          корпорации Google LLC.
        </p>
        <p>
          <br />
          ©2024 Восток Парк
        </p>
      </div>
    </div>
  );
}




