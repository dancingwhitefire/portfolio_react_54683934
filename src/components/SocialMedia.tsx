import { motion } from "framer-motion";
import styles from "./SocialMedia.module.css";
import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaTwitter,
  FaTelegram,
  FaDiscord,
  FaFacebook,
} from "react-icons/fa6";

const SocialMedia = () => {
  const socials = [
    {
      icon: <FaWhatsapp />,
      url: "https://api.whatsapp.com/send?phone=15551234567",
      class: styles.whatsapp_link,
    },
    {
      icon: <FaTelegram />,
      url: "https://web.telegram.org/k/#@mysticblackmask",
      class: styles.telegram_link,
    },
    {
      icon: <FaDiscord />,
      url: "https://discord.com/channels/@me/1321289224984596602",
      class: styles.discord_link,
    },
    {
      icon: <FaLinkedinIn />,
      url: "https://www.linkedin.com/in/mysticblackmask",
      class: styles.linkedin_link,
    },
    {
      icon: <FaTwitter />,
      url: "https://twitter.com/mysticblackmask",
      class: styles.twitter_link,
    },
    {
      icon: <FaFacebook />,
      url: "https://www.facebook.com/mysticblackmask",
      class: styles.facebook_link,
    },
    {
      icon: <FaGithub />,
      url: "https://github.com/mysticblackmask",
      class: styles.github_link,
    },
  ];
  return (
    <main className="flex items-center lg:items-start">
      <article className={styles.social_media}>
        {socials.map((social, index) => (
          <motion.ul
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 3,
              delay: 1.2,
              ease: [0, 0.71, 0.2, 1.01],
              scale: {
                type: "spring",
                damping: 5,
                stiffness: 100,
                restDelta: 0.001,
              },
            }}
          >
            <li>
              <a
                href={social.url}
                className={social.class}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.icon}
              </a>
            </li>
          </motion.ul>
        ))}
      </article>
    </main>
  );
};

export default SocialMedia;
