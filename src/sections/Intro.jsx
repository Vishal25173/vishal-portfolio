import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";

const lines = [
  {
    text: "I DON'T JUST BUILD",
    direction: -1,
    amount: 90,
  },
  {
    text: "WEBSITES.",
    direction: 1,
    amount: 130,
  },
  {
    text: "I BUILD DIGITAL",
    direction: -1,
    amount: 115,
  },
  {
    text: "EXPERIENCES.",
    direction: 1,
    amount: 150,
  },
];

function IntroLine({
  text,
  direction,
  amount,
  index,
  progress,
}) {
  const x = useTransform(
    progress,
    [0, 1],
    [
      direction * -amount,
      direction * amount,
    ]
  );

  const opacity = useTransform(
    progress,
    [0, 0.12, 0.72, 1],
    [0.2, 1, 1, 0.45]
  );

  const blur = useTransform(
    progress,
    [0, 0.18, 0.8, 1],
    [4, 0, 0, 2]
  );

  return (
    <div className="intro-line-window">
      <motion.div
        className={`intro-line intro-line-${index}`}
        style={{
          x,
          opacity,
          filter: blur,
        }}
      >
        <span>{text}</span>
      </motion.div>
    </div>
  );
}

export default function Intro() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const aboutOpacity = useTransform(
    scrollYProgress,
    [0, 0.16, 0.75, 1],
    [0, 1, 1, 0]
  );

  const aboutY = useTransform(
    scrollYProgress,
    [0, 0.22],
    [35, 0]
  );

  const copyY = useTransform(
    scrollYProgress,
    [0, 0.3, 1],
    [55, 0, -35]
  );

  const copyOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 1, 1, 0]
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="intro-section"
    >
      {/* ABOUT LABEL */}
      <motion.div
        className="intro-about-label"
        style={{
          y: aboutY,
          opacity: aboutOpacity,
        }}
      >
        <span>ABOUT</span>
      </motion.div>

      {/* MAIN TYPOGRAPHY */}
      <div className="intro-lines">
        {lines.map((line, index) => (
          <IntroLine
            key={line.text}
            text={line.text}
            direction={line.direction}
            amount={line.amount}
            index={index}
            progress={scrollYProgress}
          />
        ))}
      </div>

      {/* BIO */}
      <motion.div
        className="intro-copy-wrap"
        style={{
          y: copyY,
          opacity: copyOpacity,
        }}
      >
        <p className="intro-copy">
          I&apos;m a web developer focused on building
          <br />
          custom WordPress and PHP solutions,
          <br />
          modern React interfaces and Shopify
          <br />
          experiences that look good and work fast.
        </p>

        <div className="intro-stack">
          <span>WORDPRESS</span>
          <i />
          <span>PHP</span>
          <i />
          <span>REACT</span>
          <i />
          <span>SHOPIFY</span>
        </div>
      </motion.div>

      {/* SIDE DETAIL */}
      <div className="intro-side-label">
        <span>SCROLL</span>
        <div className="intro-side-line" />
      </div>

      <div className="intro-glow" />
    </section>
  );
}