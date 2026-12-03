import Transition from "../../components/Transition";
import { motion } from "framer-motion";
import styles from "./About.module.css";
import { iconsFront, iconsBack, iconsDev } from "../../components/Skills";
import GitHubCalendar from "react-github-calendar";
import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
const container = {
  hidden: { opacity: 1, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      delayChildren: 0.5,
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
  },
};

const About = () => {
  const color = useContext(ThemeContext);
  console.log(color);
  return (
    <Transition onAnimationComplete={() => {}}>
      <main className="mt-40 flex flex-row flex-nowrap items-stretch justify-center gap-10 px-10 pb-10">
        <section
          className={`w-1/2 items-center justify-center rounded-xl border-[1px] border-solid ${color?.mainColor === "#dc2626" || undefined ? "border-black/10 bg-[linear-gradient(110deg,#f5faff,45%,#e6f0f7,55%,#f5faff)]" : "border-white/10 bg-[linear-gradient(110deg,#1f242d,45%,#2a3a4a,55%,#1f242d)]"} bg-[length:400%_100%] bg-[position:50%_50%] px-16 py-24 text-sm transition-colors lg:w-3/5`}
        >
          <header className="flex flex-col gap-2">
            <h1
              className={`${styles.headerColor} text-5xl font-semibold text-transparent`}
            >
              Who am I
            </h1>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1,
                delay: 0.6,
                ease: [0.2, 0, 0.2, 1],
              }}
            >
              <p
                className={`${styles.textColor} text-[15px] leading-[1.5] text-neutral-300 lg:text-[16px]`}
              >
                I am a seasoned Full Stack Developer with over 8 years of
                experience creating robust and scalable web applications. My
                expertise spans backend development with Python (Django, Flask)
                and Go (Golang), and crafting dynamic frontends using React
                (Next.js), Vue.js (Nuxt.js), and Astro. Skilled in managing
                databases like PostgreSQL, MySQL, MongoDB, and Redis, I
                specialize in designing high-performance systems and
                transitioning architectures to GraphQL for optimized data
                handling. In my projects, I excel at developing modular
                microservices for real-time features, authentication, and
                notifications. I leverage DevOps tools like Docker, Kubernetes,
                and AWS to ensure seamless CI/CD pipelines, scalability, and
                reliability. My commitment to quality is reflected in my use of
                testing frameworks like Jest, Cypress, and Selenium to deliver
                stable solutions. I thrive in agile team environments,
                consistently delivering performance-optimized solutions and
                modern, user-friendly interfaces.
              </p>
            </motion.div>
            <div
              style={{
                textAlign: "center",
                padding: "2rem",
                backgroundColor:
                  color?.mainColor === "#dc2626" || undefined
                    ? "rgb(213, 227, 228)"
                    : "#1c1e22", // A darker grayish background
                borderRadius: "12px",
                boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.2)", // Subtle shadow for depth
              }}
            >
              <h2
                style={{
                  color:
                    color?.mainColor === "#dc2626" || undefined
                      ? "#1f242d"
                      : "#f0f3fd", // Soft white for better contrast
                  fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
                  marginBottom: "1.5rem",
                  fontSize: "1.8rem",
                }}
              >
                My GitHub Contributions
              </h2>
              <GitHubCalendar
                username="dancingwhitefire"
                colorScheme="dark"
                labels={{
                  totalCount: "{{count}} contributions in the last year",
                }}
                theme={{
                  light: ["hsl(0, 0%, 92%)", "firebrick"],
                  dark: [
                    color?.mainColor === "#dc2626" || undefined
                      ? "#f0f3fd"
                      : "#1f242d",
                    color?.mainColor || "rgb(18, 170, 184)",
                  ],
                }}
                showWeekdayLabels={true} // Show the weekday labels
                blockSize={14} // Slightly larger blocks
                blockRadius={4} // Rounded corners for blocks
                blockMargin={5} // Increased spacing between blocks
                style={{
                  margin: "auto",
                  borderRadius: "10px",
                  padding: "1.2rem",
                  maxWidth: "90%", // Responsive sizing
                }}
              />
            </div>
          </header>
        </section>

        <section className="flex w-1/2 flex-col items-center justify-between lg:w-2/5">
          <div
            className={`inline-flex w-full items-center justify-center rounded-xl border-[1px] border-solid ${color?.mainColor === "#dc2626" || undefined ? "border-black/10 bg-[linear-gradient(110deg,#f5faff,45%,#e6f0f7,55%,#f5faff)]" : "border-white/10 bg-[linear-gradient(110deg,#1f242d,45%,#2a3a4a,55%,#1f242d)]"} bg-[position:50%_50%] py-24 text-sm transition-colors`}
          >
            <header>
              <h2
                className={`mb-7 border-solid text-3xl font-semibold text-transparent ${styles.headerColor}`}
              >
                Frontend Skills:
              </h2>

              <motion.ul
                className="grid min-w-full grid-cols-5 gap-5"
                variants={container}
                initial="hidden"
                animate="visible"
              >
                {iconsFront.map((icon) => {
                  return (
                    <motion.li
                      key={icon.id}
                      variants={item}
                      className="flex flex-col items-center"
                    >
                      <span
                        className={`${styles.textColor} text-center text-xl`}
                      >
                        {icon.name}
                      </span>
                      <icon.img
                        className="mt-2 text-left text-7xl lg:text-6xl"
                        style={{ color: icon.color }}
                      />
                    </motion.li>
                  );
                })}
              </motion.ul>

              <h2
                className={`mb-7 mt-10 border-solid ${styles.headerColor} text-3xl font-semibold text-transparent`}
              >
                Backend Skills:
              </h2>

              <motion.ul
                className="grid min-w-full grid-cols-5 gap-5"
                variants={container}
                initial="hidden"
                animate="visible"
              >
                {iconsBack.map((icon) => {
                  return (
                    <motion.li
                      key={icon.id}
                      variants={item}
                      className="flex flex-col items-center"
                    >
                      <span
                        className={`text-center text-xl ${styles.textColor}`}
                      >
                        {icon.name}
                      </span>
                      <icon.img
                        className="mt-2 text-left text-7xl lg:text-6xl"
                        style={{ color: icon.color }}
                      />
                    </motion.li>
                  );
                })}
              </motion.ul>

              <h2
                className={`mb-7 mt-10 border-solid ${styles.headerColor} text-3xl font-semibold text-transparent`}
              >
                DevOps Skills:
              </h2>

              <motion.ul
                className="grid min-w-full grid-cols-5 gap-5"
                variants={container}
                initial="hidden"
                animate="visible"
              >
                {iconsDev.map((icon) => {
                  return (
                    <motion.li
                      key={icon.id}
                      variants={item}
                      className="flex flex-col items-center"
                    >
                      <span
                        className={`text-center text-xl ${styles.textColor}`}
                      >
                        {icon.name}
                      </span>
                      <icon.img
                        className="mt-2 text-left text-7xl lg:text-6xl"
                        style={{ color: icon.color }}
                      />
                    </motion.li>
                  );
                })}
              </motion.ul>
            </header>
          </div>
        </section>
      </main>
    </Transition>
  );
};

export default About;
