import { Link } from "react-router-dom";
import PhotoSlot from "./PhotoSlot.jsx";
import { getPhoto } from "../data/photosRepository.js";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">Berlin Marathon · 2027</span>
          <h1 className="hero__title">Sub-3, one open week at a time.</h1>
          <p className="hero__subtitle">
            I'm building toward a sub-3 hour marathon in Berlin. This is the
            long run around that: the miles, the meals, and the life that
            holds them.
          </p>
          <div className="hero__actions">
            <Link to="/running" className="btn btn-primary">
              Follow the training
            </Link>
            <Link to="/about" className="btn btn-outline">
              About this project
            </Link>
          </div>
        </div>
        <PhotoSlot photo={getPhoto("homeHero")} variant="hero" />
      </div>
    </section>
  );
}

export default Hero;
