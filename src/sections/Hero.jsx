import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";

import TechIcon from "../components/TechIcon";

const techItems = [
  {
    name: "WordPress",
    type: "wordpress",
    position: "top-left",
  },
  {
    name: "React",
    type: "react",
    position: "top-right",
  },
  {
    name: "PHP",
    type: "php",
    position: "bottom-left",
  },
  {
    name: "Shopify",
    type: "shopify",
    position: "bottom-right",
  },
];

function HeroTitle() {
  return (
    <div className="hero-title">
      <div className="hero-title-outline">
        VISHAL
        <br />
        KUMAR
      </div>

      <div className="hero-title-main">
        <div className="hero-title-line">
          VISHAL
        </div>

        <div className="hero-title-line hero-title-second">
          <span>KUMAR</span>

          <motion.span
            className="title-blink-dot"
            animate={{
              opacity: [0.55, 1, 0.55],
              scale: [0.9, 1, 0.9],
              boxShadow: [
                "0 0 8px rgba(139, 92, 246, 0.25)",
                "0 0 18px rgba(139, 92, 246, 0.65)",
                "0 0 8px rgba(139, 92, 246, 0.25)",
              ],
            }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const eyebrowY = useTransform(
    scrollYProgress,
    [0, 0.6, 1],
    [0, -5, -40]
  );

  const eyebrowOpacity = useTransform(
    scrollYProgress,
    [0, 0.65, 0.88],
    [1, 0.9, 0]
  );

  const titleY = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    [0, -10, -65]
  );

  const titleScale = useTransform(
    scrollYProgress,
    [0, 0.6, 1],
    [1, 1.015, 1.07]
  );

  const titleOpacity = useTransform(
    scrollYProgress,
    [0, 0.62, 0.86, 1],
    [1, 1, 0.45, 0]
  );

  const beamScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [1, 1.1, 1.9]
  );

  const beamOpacity = useTransform(
    scrollYProgress,
    [0, 0.68, 0.9, 1],
    [0.8, 0.7, 0.25, 0]
  );

  const contentY = useTransform(
    scrollYProgress,
    [0, 0.55, 0.8],
    [0, -8, -55]
  );

  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.55, 0.8],
    [1, 0.9, 0]
  );

  const scrollOpacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.55],
    [1, 1, 0]
  );

  const gridOpacity = useTransform(
    scrollYProgress,
    [0, 0.55, 0.9],
    [1, 0.65, 0]
  );

  const endOpacity = useTransform(
    scrollYProgress,
    [0.84, 0.96, 1],
    [0, 0.4, 1]
  );

  return (
    <section
      ref={heroRef}
      id="home"
      className="hero"
    >
      <div className="hero-sticky">
        {/* BACKGROUND */}
        <motion.div
          className="hero-grid"
          style={{
            opacity: gridOpacity,
          }}
        />

        <div className="background-glow" />

        {/* TOP SKILLS */}
        <div className="eyebrow-anchor">
          <motion.div
            className="hero-eyebrow"
            style={{
              y: eyebrowY,
              opacity: eyebrowOpacity,
            }}
          >
            WORDPRESS
            <span>•</span>
            PHP
            <span>•</span>
            REACT
            <span>•</span>
            SHOPIFY
          </motion.div>
        </div>

        {/* TECH ICONS */}
        <div className="tech-layer">
          {techItems.map((item) => (
            <TechIcon
              key={item.name}
              name={item.name}
              type={item.type}
              position={item.position}
              progress={scrollYProgress}
            />
          ))}
        </div>

        {/* CENTER LIGHT */}
        <div className="beam-anchor">
          <motion.div
            className="light-beam"
            style={{
              scaleX: beamScale,
              opacity: beamOpacity,
            }}
          />

          <div className="beam-glow" />
        </div>

        {/* TITLE */}
        <div className="title-anchor">
          <motion.div
            className="hero-title-motion"
            style={{
              y: titleY,
              scale: titleScale,
              opacity: titleOpacity,
            }}
          >
            <HeroTitle />
          </motion.div>
        </div>

        {/* CONTENT */}
        <div className="content-anchor">
          <motion.div
            className="hero-content"
            style={{
              y: contentY,
              opacity: contentOpacity,
            }}
          >
            <p className="hero-description">
              Building custom websites, e-commerce experiences
              <br />
              and modern digital interfaces.
            </p>

            <div className="hero-actions">
              <a
                href="#work"
                className="primary-btn"
              >
                View My Work
                <span>↗</span>
              </a>

              <a
                href="#contact"
                className="secondary-btn"
              >
                Get In Touch
              </a>
            </div>
          </motion.div>
        </div>

        {/* SCROLL */}
        <div className="scroll-ui">
          <motion.div
            className="scroll-indicator"
            style={{
              opacity: scrollOpacity,
            }}
          >
            <span>Scroll to explore</span>

            <div className="scroll-line">
              <span />
            </div>
          </motion.div>
        </div>

        {/* END TRANSITION */}
        <motion.div
          className="hero-end"
          style={{
            opacity: endOpacity,
          }}
        />
      </div>
    </section>
  );
}