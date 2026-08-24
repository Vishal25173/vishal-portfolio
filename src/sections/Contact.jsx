import { motion } from "motion/react";

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3"
        y="5"
        width="18"
        height="14"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="m4 7 8 6 8-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M20.1 3.9A10.1 10.1 0 0 0 3.4 16.1L2 22l6-1.4a10.1 10.1 0 0 0 12.1-16.7Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M8.3 7.6c.3-.2.7-.2.9.1l1 1.5c.2.3.2.6 0 .9l-.6.7c.7 1.3 1.8 2.4 3.1 3.1l.7-.6c.3-.2.6-.2.9 0l1.5 1c.3.2.3.6.1.9l-.5.7c-.4.5-1 .8-1.6.7-3.9-.6-6.5-3.2-7.1-7.1-.1-.6.2-1.2.7-1.6l.9-.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M8 10v7M8 7.2v.1M12 17v-4.1c0-1.6 1-2.6 2.4-2.6 1.5 0 2.4 1 2.4 2.8V17M12 10.4V17"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle
        cx="12"
        cy="12"
        r="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle
        cx="17.3"
        cy="6.8"
        r="1"
        fill="currentColor"
      />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path
        d="M5 15 15 5M7 5h8v8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="contact-section"
    >
      <div className="contact-bg-grid" />

      <div className="contact-orb contact-orb-one" />
      <div className="contact-orb contact-orb-two" />

      <div className="contact-container">

        {/* =========================================
            HEADER
        ========================================= */}

        <motion.div
          className="contact-top"
          initial={{
            opacity: 0,
            y: 28,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.7,
          }}
        >
          <div className="contact-kicker">
            <span />
            CONTACT
          </div>

          <div className="contact-status">
            <span className="contact-status-dot" />
            Available for new projects
          </div>
        </motion.div>

        {/* =========================================
            MAIN
        ========================================= */}

        <div className="contact-main">

          <motion.div
            className="contact-heading-wrap"
            initial={{
              opacity: 0,
              y: 45,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.8,
              delay: 0.05,
            }}
          >
            <h2>
              Let&apos;s
              <br />
              <span>talk.</span>
            </h2>

            <div className="contact-heading-mark">
              ✦
            </div>
          </motion.div>

          <motion.div
            className="contact-copy-wrap"
            initial={{
              opacity: 0,
              y: 35,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.75,
              delay: 0.15,
            }}
          >
            <p className="contact-copy">
              Have a project, a website idea,
              or something that needs fixing?
              Let&apos;s turn it into something
              clean, useful and memorable.
            </p>

            <div className="contact-actions">

              <a
                href="mailto:vk7735032@gmail.com"
                className="contact-primary"
              >
                <span className="contact-action-icon">
                  <MailIcon />
                </span>

                <span className="contact-action-text">
                  <small>Email</small>
                  <strong>Start a conversation</strong>
                </span>

                <span className="contact-action-arrow">
                  <ArrowIcon />
                </span>
              </a>

              <a
                href="https://wa.me/917009125173"
                target="_blank"
                rel="noreferrer"
                className="contact-secondary"
              >
                <span className="contact-action-icon">
                  <WhatsAppIcon />
                </span>

                <span className="contact-action-text">
                  <small>WhatsApp</small>
                  <strong>Let&apos;s chat</strong>
                </span>

                <span className="contact-action-arrow">
                  <ArrowIcon />
                </span>
              </a>

            </div>
          </motion.div>
        </div>

        {/* =========================================
            SOCIAL LINKS
        ========================================= */}

        <motion.div
          className="contact-socials"
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.7,
            delay: 0.2,
          }}
        >
          <span className="contact-social-label">
            FIND ME ONLINE
          </span>

          <div className="contact-social-grid">

            <a
              href="https://www.linkedin.com/in/vishal-kumar-36b25a272"
              target="_blank"
              rel="noreferrer"
              className="contact-social-card"
              aria-label="LinkedIn"
            >
              <span className="contact-social-icon">
                <LinkedinIcon />
              </span>

              <span className="contact-social-name">
                LinkedIn
              </span>

              <span className="contact-social-arrow">
                <ArrowIcon />
              </span>
            </a>

            <a
              href="https://www.instagram.com/_.dawn_dreamer._/?igsi=azN2d3hlMnJvcGxr"
              target="_blank"
              rel="noreferrer"
              className="contact-social-card"
              aria-label="Instagram"
            >
              <span className="contact-social-icon">
                <InstagramIcon />
              </span>

              <span className="contact-social-name">
                Instagram
              </span>

              <span className="contact-social-arrow">
                <ArrowIcon />
              </span>
            </a>

          </div>
        </motion.div>

        {/* =========================================
            INFO ROW
        ========================================= */}

        <motion.div
          className="contact-info-grid"
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 0.8,
            delay: 0.28,
          }}
        >
          <div className="contact-info-item">
            <span>EMAIL</span>
            <a href="mailto:vk7735032@gmail.com">
              vk7735032@gmail.com
            </a>
          </div>

          <div className="contact-info-item">
            <span>PHONE</span>
            <a href="tel:+917009125173">
              +91 7009125173
            </a>
          </div>

          <div className="contact-info-item">
            <span>FOCUS</span>
            <strong>
              WordPress · PHP · React · Shopify
            </strong>
          </div>
        </motion.div>

        {/* =========================================
            FOOTER
        ========================================= */}

        <footer className="contact-footer">
          <span>
            Vishal Kumar
          </span>

          <span>
            Built with React
          </span>

          <span>
            © {new Date().getFullYear()}
          </span>
        </footer>

      </div>
    </section>
  );
}