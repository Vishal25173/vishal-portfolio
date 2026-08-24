import { motion, useScroll, useTransform } from "motion/react";

const navItems = [
  {
    label: "Home",
    href: "#home",
  },
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Work",
    href: "#work",
  },
  {
    label: "Skills",
    href: "#skills",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const { scrollY } = useScroll();

  const navY = useTransform(
    scrollY,
    [0, 80],
    [0, 6]
  );

  const navWidth = useTransform(
    scrollY,
    [0, 80],
    ["100%", "94%"]
  );

  const navRadius = useTransform(
    scrollY,
    [0, 80],
    ["0px", "18px"]
  );

  return (
    <div className="navbar-shell">
      <motion.header
        className="navbar"
        style={{
          y: navY,
          width: navWidth,
          borderRadius: navRadius,
        }}
      >
        <a
          href="#home"
          className="navbar-logo"
        >
          VK<span>.</span>
        </a>

        <nav className="navbar-links">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="navbar-cta"
        >
          <span>Let&apos;s Talk</span>
          <span className="navbar-arrow">
            ↗
          </span>
        </a>
      </motion.header>
    </div>
  );
}