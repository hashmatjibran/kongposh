
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiArrowDown,
  FiArrowUpRight,
  FiPlay,
} from "react-icons/fi";
import "../styles/home.css";
import hero1 from "../assets/images/hero1.jpg";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/hero3.jpg";

import project1 from '../assets/images/project 1.jpeg';
import project2 from '../assets/images/project 2.jpeg';
import project3 from '../assets/images/project 3.jpeg';


const heroImages = [
  {
    url: hero1,
    title: "Stories that",
    second: "stay forever.",
    location: "KASHMIR · INDIA",
  },
  {
    url: hero2,
    title: "Moments that",
    second: "become memories.",
    location: "LOVE · EMOTION · ART",
  },
  {
    url: hero3,
    title: "Beyond the",
    second: "ordinary.",
    location: "WEDDING FILMS · PHOTOGRAPHY",
  },
];

const projects = [
  {
    number: "01",
    name: "Mehandi of Love",
    category: "WEDDING PHOTOGRAPHY",
    image: project1,
    className: "project-large",
  },
  {
    number: "02",
    name: "The Art of Togetherness",
    category: "WEDDING PHOTOGRAPHY",
    image:
     project2,
    className: "project-small",
  },
  {
    number: "03",
    name: "A Beautiful Beginning",
    category: "WEDDING PHOTOGRAPHY",
    image:
      project3,
    className: "project-small",
  },
];

const services = [
  ["01", "Wedding Photography", "Honest moments, beautifully preserved."],
  ["02", "Cinematic Wedding Films", "Your story told like a motion picture."],
  ["03", "Pre-Wedding Stories", "A celebration of the moments before."],
  ["04", "Destination Weddings", "Beautiful stories, wherever they happen."],
];

function Reveal({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 45 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroImages.length);
    }, 6500);

    return () => clearInterval(interval);
  }, []);

  const current = heroImages[activeSlide];

  return (
    <main className="home-page">

      {/* HERO */}
      <section className="hero" id="home">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlide}
            className="hero-image"
            style={{ backgroundImage: `url(${current.url})` }}
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.5 },
              scale: { duration: 7, ease: "linear" },
            }}
          />
        </AnimatePresence>

        <div className="hero-overlay" />

        <div className="hero-content container">
          <motion.div
            key={`text-${activeSlide}`}
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >

            
            <span className="hero-eyebrow">
              <span className="eyebrow-line" />
              {current.location}
            </span>

            <h1 className="hero-heading">
              {current.title}
              <br />
              <em>{current.second}</em>
            </h1>

            <p className="hero-description">
              We capture the feeling, the emotion and the little
              moments that make your story uniquely yours.
            </p>

            <a href="#stories" className="hero-button">
              EXPLORE OUR STORIES
              <FiArrowUpRight />
            </a>
          </motion.div>
        </div>

        <div className="hero-bottom container">
          <div className="hero-counter">
            <span>0{activeSlide + 1}</span>
            <div className="counter-line">
              <motion.div
                key={activeSlide}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 6.5, ease: "linear" }}
              />
            </div>
            <span>0{heroImages.length}</span>
          </div>

          <div className="hero-bottom-label">
            THE ART OF STORYTELLING
          </div>

          <a href="#intro" className="scroll-link">
            SCROLL TO DISCOVER <FiArrowDown />
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section section-padding" id="intro">
        <div className="container intro-grid">
          <Reveal>
            <span className="section-label">
              <span /> WHO WE ARE
            </span>
            <h2 className="intro-heading display-font">
              Every love story
              <br />
              has a <em>soul.</em>
            </h2>
          </Reveal>

          <Reveal className="intro-description">
            <p>
              Some moments are too beautiful to fade away.
              At Kong Posh Studios, we believe photography is
              more than just capturing an image. It is about
              preserving emotions, creating memories and
              telling stories that last a lifetime.
            </p>

            <a href="#about" className="text-link">
              DISCOVER OUR PHILOSOPHY <FiArrowUpRight />
            </a>
          </Reveal>
        </div>
      </section>

      {/* FEATURED STORIES */}
      <section className="stories-section section-padding" id="stories">
        <div className="container">
          <Reveal className="section-heading-row">
            <div>
              <span className="section-label">
                <span /> SELECTED WORK
              </span>
              <h2 className="section-heading display-font">
                Stories worth <em>remembering.</em>
              </h2>
            </div>

            <a href="#contact" className="text-link">
              VIEW ALL STORIES <FiArrowUpRight />
            </a>
          </Reveal>

          <div className="projects-grid">
            {projects.map((project) => (
              <Reveal
                className={`project-card ${project.className}`}
                key={project.number}
              >
                <div className="project-image-wrap">
                  <img src={project.image} alt={project.name} />
                  <div className="project-image-overlay">
                    <span>{project.number}</span>
                    <FiArrowUpRight />
                  </div>
                </div>

                <div className="project-info">
                  <div>
                    <span className="project-category">
                      {project.category}
                    </span>
                    <h3>{project.name}</h3>
                  </div>
                  <span className="project-number">
                    {project.number}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CINEMATIC STATEMENT */}
      <section className="statement-section" id="about">
        <div className="statement-background" />
        <div className="statement-overlay" />

        <Reveal className="statement-content">
          <span className="section-label">
            <span /> OUR PHILOSOPHY
          </span>
          <h2 className="display-font">
            We don't just
            <br />
            capture <em>moments.</em>
            <br />
            We preserve feelings.
          </h2>
          <p>
            Because the best photographs don't just show you
            what happened. They make you feel it all over again.
          </p>
        </Reveal>
      </section>

      {/* SERVICES */}
      <section className="services-section section-padding" id="services">
        <div className="container">
          <Reveal>
            <span className="section-label">
              <span /> WHAT WE CREATE
            </span>
            <h2 className="section-heading display-font">
              Crafted with <em>intention.</em>
            </h2>
          </Reveal>

          <div className="services-list">
            {services.map(([number, name, description]) => (
              <Reveal key={number}>
                <div className="service-row">
                  <span className="service-number">{number}</span>
                  <h3>{name}</h3>
                  <p>{description}</p>
                  <FiArrowUpRight className="service-arrow" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="contact-section" id="contact">
        <div className="container contact-content">
          <Reveal>
            <span className="section-label">
              <span /> LET'S CREATE SOMETHING BEAUTIFUL
            </span>
            <h2 className="display-font">
              Your story deserves
              <br />
              to be <em>remembered.</em>
            </h2>
            <a href="mailto:hello@kongposhstudios.com" className="contact-button">
              START A CONVERSATION <FiArrowUpRight />
            </a>
          </Reveal>
        </div>
      </section>

    </main>
  );
}
