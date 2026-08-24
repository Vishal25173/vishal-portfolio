import { motion, useTransform } from "motion/react";
import {
  FaWordpress,
  FaReact,
  FaPhp,
  FaShopify,
} from "react-icons/fa";

const iconMap = {
  wordpress: FaWordpress,
  react: FaReact,
  php: FaPhp,
  shopify: FaShopify,
};

const hoverAnimationMap = {
  wordpress: {
    rotate: -10,
    scale: 1.12,
  },

  react: {
    rotate: 360,
    scale: 1.12,
  },

  php: {
    scale: 1.12,
  },

  shopify: {
    rotate: 10,
    scale: 1.12,
  },
};

function TechIcon({
  name,
  type,
  position,
  progress,
}) {
  const Icon = iconMap[type];

  const isLeft = position.includes("left");
  const isTop = position.includes("top");

  const x = useTransform(
    progress,
    [0, 0.5, 0.82],
    isLeft
      ? [0, 10, 150]
      : [0, -10, -150]
  );

  const y = useTransform(
    progress,
    [0, 0.5, 0.82],
    isTop
      ? [0, 8, 68]
      : [0, -8, -68]
  );

  const scale = useTransform(
    progress,
    [0, 0.55, 0.82],
    [1, 0.98, 0.72]
  );

  const opacity = useTransform(
    progress,
    [0, 0.62, 0.82],
    [1, 1, 0]
  );

  if (!Icon) {
    return null;
  }

  return (
    <div className={`tech-anchor ${position}`}>
      <motion.div
        className={`tech-item tech-${type}`}
        style={{
          x,
          y,
          scale,
          opacity,
        }}
        whileHover={{
          scale: 1.12,
        }}
        transition={{
          type: "spring",
          stiffness: 340,
          damping: 18,
        }}
      >
        <motion.div
          className="tech-icon-wrap"
          whileHover={hoverAnimationMap[type]}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 15,
          }}
        >
          <motion.div
            className="tech-icon-motion"
            whileHover={{
              scale: 1.04,
            }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 16,
            }}
          >
            <Icon className="tech-icon" />
          </motion.div>
        </motion.div>

        <span className="tech-tooltip">
          {name}
        </span>
      </motion.div>
    </div>
  );
}

export default TechIcon;