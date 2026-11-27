
"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Cpu,
  Bot,
  CircuitBoard,
  Trophy,
  Users,
  Lightbulb,
  Instagram,
  Linkedin,
  CalendarDays,
} from "lucide-react";

const navItems = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Events", "#events"],
  ["Achievements", "#achievements"],
  ["Faculty & Team", "#team"],
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: "easeOut" as const },
  },
};

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main>
      {/* NAVIGATION */}
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <a href="#home" className="brand">
          <img src="/logo/arc-sjec.jpeg" alt="ARC SJEC Logo" />
          <span>
            <span className="brand-name">ARC | SJEC</span>
            <span className="brand-sub">AUTOMATION & ROBOTICS CLUB</span>
          </span>
        </a>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map(([label, link]) => (
            <a key={label} href={link} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            href="#recruitment"
            className="nav-join"
            onClick={() => setMenuOpen(false)}
          >
            Join ARC <ArrowUpRight size={13} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            ST JOSEPH ENGINEERING COLLEGE
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 45 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            WELCOME
            <span>TO ARC.</span>
            <span>SJEC.</span>
          </motion.h1>

          <motion.div
            className="hero-tagline"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 1 }}
          >
            INNOVATE | AUTOMATE | DOMINATE
          </motion.div>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
          >
            Where engineering meets imagination. We are a community of
            innovators exploring robotics, automation and technology,
            transforming ideas into meaningful creations.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
          >
            <a href="#about" className="btn-primary">
              EXPLORE ARC <ArrowRight size={16} />
            </a>
            <a href="#projects" className="btn-outline">
              OUR PROJECTS
            </a>
          </motion.div>
        </div>

        <motion.img
          src="/logo/arc-sjec.jpeg"
          alt="ARC Robotics Club emblem"
          className="hero-logo"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        />

        <div className="hero-bottom">
          <ArrowDown size={15} />
          SCROLL TO EXPLORE
          <span className="scroll-line" />
        </div>
      </section>

      {/* ABOUT */}
      <section className="section section-light" id="about">
        <div className="about-grid">
          <motion.div
            className="about-mark"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <img src="/logo/arc-sjec.jpeg" alt="ARC emblem" />
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="section-label">WHO WE ARE</div>
            <h2 className="section-title">
              MORE THAN A CLUB.
              <br />
              <span>A COMMUNITY.</span>
            </h2>
            <p className="section-description">
              The Automation & Robotics Club of St Joseph Engineering College
              brings together curious minds passionate about building,
              experimenting and innovating. We believe in learning by doing
              and turning ambitious ideas into practical engineering
              solutions.
            </p>
            <div className="domain-list">
              <span>ROBOTICS</span>
              <span>AUTOMATION</span>
              <span>IOT</span>
              <span>EMBEDDED SYSTEMS</span>
              <span>INNOVATION</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section section-dark" id="projects">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="section-label">BUILT BY OUR MEMBERS</div>
          <h2 className="section-title">
            IDEAS INTO <span>REALITY.</span>
          </h2>
          <p className="section-description">
            A glimpse into the projects, experiments and innovations
            developed by the ARC community.
          </p>
        </motion.div>

        <div className="project-grid">
          {[
            {
              icon: <Bot size={55} strokeWidth={1.2} />,
              title: "Robotics & Automation",
              text: "Explore intelligent machines and practical automation solutions.",
              tag: "ROBOTICS",
            },
            {
              icon: <CircuitBoard size={55} strokeWidth={1.2} />,
              title: "Embedded Innovations",
              text: "Electronics, microcontrollers and connected engineering systems.",
              tag: "EMBEDDED SYSTEMS",
            },
            {
              icon: <Cpu size={55} strokeWidth={1.2} />,
              title: "Smart Technology",
              text: "Innovative applications combining hardware and software.",
              tag: "INNOVATION",
            },
          ].map((project, index) => (
            <motion.article
              className="project-card"
              key={project.title}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="project-visual">{project.icon}</div>
              <div className="project-info">
                <div className="section-label">{project.tag}</div>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <a href="/projects" className="text-link">
                  EXPLORE PROJECTS <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div style={{ marginTop: 35 }}>
          <a href="/projects" className="btn-outline">
            VIEW ALL PROJECTS <ArrowRight size={15} />
          </a>
        </div>
      </section>

      {/* EVENTS */}
      <section className="section section-light" id="events">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="section-label">LEARN. BUILD. COMPETE.</div>
          <h2 className="section-title">
            WHERE IDEAS <span>MEET ACTION.</span>
          </h2>
          <p className="section-description">
            Workshops, technical sessions, hackathons and experiences that
            bring our community together.
          </p>
        </motion.div>

        <div className="events-grid">
          {[
            ["01", "Technical Workshops", "Hands-on sessions and practical learning."],
            ["02", "Hackathons & Ideathons", "Turning innovative ideas into prototypes."],
            ["03", "Industrial Visits", "Exploring engineering beyond the classroom."],
            ["04", "Competitions", "Testing our skills on bigger platforms."],
          ].map(([number, title, description]) => (
            <motion.article
              className="event-item"
              key={number}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div>
                <div className="section-label">ARC ACTIVITIES</div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
              <span className="event-number">{number}</span>
            </motion.article>
          ))}
        </div>

        <a href="/events" className="text-link">
          EXPLORE OUR EVENTS <ArrowRight size={15} />
        </a>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="section section-dark" id="achievements">
        <div className="achievement-band">
          <motion.div
            className="achievement-visual"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Trophy size={115} strokeWidth={0.8} />
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="section-label">OUR JOURNEY</div>
            <h2 className="section-title">
              BUILT WITH PASSION.
              <br />
              <span>RECOGNIZED THROUGH ACTION.</span>
            </h2>
            <p className="achievement-text">
              Every competition, every prototype and every challenge is
              another opportunity to learn and grow. Celebrate the milestones
              and achievements of ARC members.
            </p>
            <div className="achievement-highlight">Excellence in Action.</div>
            <a href="/achievements" className="text-link">
              DISCOVER OUR ACHIEVEMENTS <ArrowRight size={15} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* FACULTY AND TEAM */}
      <section className="section section-light" id="team">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="section-label">THE PEOPLE BEHIND ARC</div>
          <h2 className="section-title">
            GREAT IDEAS.
            <br />
            <span>GREAT PEOPLE.</span>
          </h2>
          <p className="section-description">
            Meet the faculty coordinator and the student leaders who
            contribute to the growth of our club.
          </p>
        </motion.div>

        <div className="team-grid">
          {[
            ["Faculty Coordinator", "Faculty Mentor"],
            ["Core Committee", "Student Leadership"],
            ["ARC Members", "Our Community"],
          ].map(([title, role]) => (
            <motion.article
              className="team-card"
              key={title}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="team-avatar">
                <Users size={38} strokeWidth={1.2} />
              </div>
              <h3>{title}</h3>
              <p>{role}</p>
            </motion.article>
          ))}
        </div>

        <div style={{ marginTop: 30 }}>
          <a href="/team" className="text-link">
            MEET THE TEAM <ArrowRight size={15} />
          </a>
        </div>
      </section>

      {/* RECRUITMENT */}
      <section className="recruit-section" id="recruitment">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="section-label">YOUR JOURNEY STARTS HERE</div>
          <h2 className="section-title">
            HAVE AN IDEA?
            <br />
            <span>LET'S BUILD IT TOGETHER.</span>
          </h2>
          <p>
            Curious about robotics, automation and technology? Bring your
            ideas, discover your potential and become part of the ARC
            community.
          </p>
          <a href="/recruitment" className="btn-primary">
            JOIN ARC <ArrowUpRight size={16} />
          </a>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="footer-top">
          <div className="brand">
            <img src="/logo/arc-sjec.jpeg" alt="ARC SJEC" />
            <span>
              <span className="brand-name">ARC | SJEC</span>
              <span className="brand-sub">AUTOMATION & ROBOTICS CLUB</span>
            </span>
          </div>

          <div>
            <div className="footer-tagline">
              INNOVATE | AUTOMATE | DOMINATE
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
           © 2026 ARC – SJEC. All rights reserved.
          </span>
          <span>St Joseph Engineering College</span>
        </div>
      </footer>
    </main>
  );
}
