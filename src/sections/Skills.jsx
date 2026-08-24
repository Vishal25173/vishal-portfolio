import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";

const coreSkills = [
  {
    name: "WordPress",
    label: "CMS / Development",
  },
  {
    name: "PHP",
    label: "Backend",
  },
  {
    name: "React",
    label: "Frontend",
  },
  {
    name: "Shopify",
    label: "E-commerce",
  },
];

const skillGroups = [
  {
    title: "WordPress",
    skills: [
      "WordPress Core",
      "Custom Plugin Development",
      "Elementor",
      "WooCommerce",
    ],
  },
  {
    title: "Frontend",
    skills: [
      "React",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Bootstrap",
    ],
  },
  {
    title: "Backend & Database",
    skills: [
      "PHP",
      "MySQL",
      "AJAX",
    ],
  },
  {
    title: "Tools",
    skills: [
      "GitHub",
      "cPanel",
      "Figma",
      "Figma to WordPress",
    ],
  },
  {
    title: "Optimization",
    skills: [
      "Responsive Design",
      "Website Optimization",
      "Basic SEO",
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [70, 0, 0, -40]
  );

  const headingOpacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.8, 1],
    [0, 1, 1, 0.35]
  );

  const coreY = useTransform(
    scrollYProgress,
    [0.08, 0.35, 0.8, 1],
    [70, 0, -15, -40]
  );

  const coreOpacity = useTransform(
    scrollYProgress,
    [0.08, 0.25, 0.82, 1],
    [0, 1, 1, 0.3]
  );

  const groupsY = useTransform(
    scrollYProgress,
    [0.18, 0.42, 0.82, 1],
    [90, 0, -10, -50]
  );

  const groupsOpacity = useTransform(
    scrollYProgress,
    [0.18, 0.34, 0.84, 1],
    [0, 1, 1, 0.25]
  );

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="skills-section"
    >
      <div className="skills-container">

        {/* =================================================
            HEADER
        ================================================= */}

        <motion.div
          className="skills-header"
          style={{
            y: headingY,
            opacity: headingOpacity,
          }}
        >
          <span className="skills-eyebrow">
            SKILLS & TECHNOLOGIES
          </span>

          <h2>
            My technical
            <br />
            <span>stack.</span>
          </h2>

          <p>
            A practical stack focused on building,
            customizing and optimizing modern
            websites and digital experiences.
          </p>
        </motion.div>

        {/* =================================================
            CORE STACK
        ================================================= */}

        <motion.div
          className="skills-core-grid"
          style={{
            y: coreY,
            opacity: coreOpacity,
          }}
        >
          {coreSkills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="skill-core-card"
              whileHover={{
                y: -6,
              }}
              transition={{
                duration: 0.25,
              }}
            >
              <span className="skill-core-number">
                0{index + 1}
              </span>

              <div className="skill-core-content">
                <span className="skill-core-label">
                  {skill.label}
                </span>

                <h3>
                  {skill.name}
                </h3>
              </div>

              <span className="skill-core-arrow">
                ↗
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* =================================================
            SKILL GROUPS
        ================================================= */}

        <motion.div
          className="skills-groups"
          style={{
            y: groupsY,
            opacity: groupsOpacity,
          }}
        >
          {skillGroups.map((group) => (
            <div
              className="skills-group"
              key={group.title}
            >
              <div className="skills-group-header">
                <h3>
                  {group.title}
                </h3>

                <span>
                  {String(
                    group.skills.length
                  ).padStart(2, "0")}
                </span>
              </div>

              <div className="skills-tags">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={
                      skill === "React"
                        ? "skill-tag skill-tag-react"
                        : "skill-tag"
                    }
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* =================================================
            BOTTOM LINE
        ================================================= */}

        <div className="skills-bottom-line">
          <span>WORDPRESS</span>
          <i />
          <span>PHP</span>
          <i />
          <span>REACT</span>
          <i />
          <span>SHOPIFY</span>
        </div>

      </div>
    </section>
  );
}