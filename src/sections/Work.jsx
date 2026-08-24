import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
} from "motion/react";

const projects = [
  {
    number: "01",
    title: "Liora Grow",
    category: "WordPress · Digital Agency",
    url: "https://lioragrow.com/",
    image: "lioragrow.webp",
  },
  {
    number: "02",
    title: "Pebble Stone Bazaar",
    category: "React · Modern Web App",
    url: "https://pebble-stone-bazaar.lovable.app/",
    image: "pebblestonebazaar.webp",
  },
  {
    number: "03",
    title: "Guruji Metals",
    category: "WordPress · Industrial B2B",
    url: "https://gurujimetalss.com/",
    image: "gurujimetalss.webp",
  },
  {
    number: "04",
    title: "Satbir Bhullar",
    category: "WordPress · Professional Website",
    url: "https://satbirbhullar.ca/",
    image: "satbirbhullar.webp",
  },
  {
    number: "05",
    title: "Fabulik Fashion",
    category: "WordPress · E-commerce",
    url: "https://fabulikfashion.com/",
    image: "fabulikfashion.webp",
  },
  {
    number: "06",
    title: "Webczar Solutions",
    category: "WordPress · Business Website",
    url: "https://www.webczarsolutions.in/",
    image: "webczarsolutions.webp",
  },
  {
    number: "07",
    title: "BJF India",
    category: "WordPress · Custom Website",
    url: "https://bjfindia.com/",
    image: "bjfindia.webp",
  },
  {
    number: "08",
    title: "RG Partners",
    category: "WordPress · Finance Website",
    url: "https://rgpartners.com.au/",
    image: "rgpartners.webp",
  },
  {
    number: "09",
    title: "Modern Clinical Lab",
    category: "WordPress · Healthcare",
    url: "https://modernclinicallab.com/",
    image: "modernclinicallab.webp",
  },
  {
    number: "10",
    title: "Maruti Movers",
    category: "WordPress · Service Website",
    url: "https://marutimovers.com/",
    image: "marutimovers.webp",
  },
  {
    number: "11",
    title: "Write Dissertation",
    category: "WordPress · Custom Development",
    url: "https://writedissertation.com/",
    image: "writedissertation.webp",
  },
  {
    number: "12",
    title: "The Podcast Production",
    category: "WordPress · Creative Website",
    url: "https://thepodcastproduction.com/",
    image: "thepodcastproduction.webp",
  },
  {
    number: "13",
    title: "Air Force School Chandigarh",
    category: "WordPress · Education Website",
    url: "http://www.airforceschoolchandigarh.com/",
    image: "airforceschoolchandigarh.webp",
  },
];

function getFaviconUrl(url) {
  try {
    const domain = new URL(url).hostname;

    return `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;
  } catch {
    return "";
  }
}

function ProjectCard({ project }) {
  const favicon = getFaviconUrl(project.url);

  return (
    <article className="work-card">
      {/* HOMEPAGE PREVIEW */}

      <div className="work-preview">
        <img
          src={`/projects/${project.image}`}
          alt={`${project.title} homepage`}
          className="work-preview-image"
          loading="lazy"
          decoding="async"
        />

        <div className="work-preview-shade" />

        {/* WEBSITE BRAND */}

        <div className="work-brand">
          <div className="work-brand-logo">
            {favicon && (
              <img
                src={favicon}
                alt=""
                loading="lazy"
              />
            )}
          </div>

          <span className="work-brand-domain">
            {new URL(project.url).hostname.replace(
              /^www\./,
              ""
            )}
          </span>

          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="work-preview-link"
            aria-label={`Open ${project.title}`}
          >
            ↗
          </a>
        </div>
      </div>

      {/* PROJECT INFO */}

      <div className="work-card-info">
        <div className="work-card-meta">
          <span className="work-number">
            {project.number}
          </span>

          <span className="work-category">
            {project.category}
          </span>
        </div>

        <h3 className="work-card-title">
          {project.title}
        </h3>

        <div className="work-card-footer">
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="work-view"
          >
            View Project
            <span>↗</span>
          </a>

          <span className="work-card-arrow">
            ↗
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  /* =========================================
     HEADING
  ========================================= */

  const headingY = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [0, 0, -10, -20]
  );

  const headingOpacity = useTransform(
    scrollYProgress,
    [0, 0.75, 0.9, 1],
    [1, 1, 0.9, 0.45]
  );

  /* =========================================
     HORIZONTAL PROJECT MOVEMENT
  ========================================= */

  const trackX = useTransform(
    scrollYProgress,
    [0, 0.2, 0.35, 1],
    [
      "0%",
      "0%",
      "-10%",
      "-78%",
    ]
  );

  /* =========================================
     PROGRESS BAR
  ========================================= */

  const progressScale = useTransform(
    scrollYProgress,
    [0.2, 1],
    [0, 1]
  );

  return (
    <section
      ref={sectionRef}
      id="work"
      className="work-section"
    >
      <div className="work-sticky">

        {/* ================================
            SECTION TITLE
        ================================= */}

        <motion.div
          className="work-heading"
          style={{
            y: headingY,
            opacity: headingOpacity,
          }}
        >
          <span className="work-eyebrow">
            SELECTED WORK
          </span>

          <h2>
            Things I&apos;ve
            <br />
            built.
          </h2>
        </motion.div>

        {/* ================================
            PROJECT TRACK
        ================================= */}

        <div className="work-track-window">
          <motion.div
            className="work-track"
            style={{
              x: trackX,
            }}
          >
            {projects.map((project) => (
              <ProjectCard
                key={project.number}
                project={project}
              />
            ))}
          </motion.div>
        </div>

        {/* ================================
            BOTTOM UI
        ================================= */}

        <div className="work-bottom-ui">
          <div className="work-progress">
            <span>01</span>

            <div className="work-progress-line">
              <motion.div
                style={{
                  scaleX: progressScale,
                }}
              />
            </div>

            <span>13</span>
          </div>

          <div className="work-scroll-hint">
            <span>
              Scroll to explore
            </span>

            <span className="work-scroll-arrow">
              ↓
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}