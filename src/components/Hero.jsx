import { Link } from "react-router-dom";
import PhotoSlot from "./PhotoSlot.jsx";
import EditableText from "../edit/EditableText.jsx";
import { getPhoto } from "../data/photosRepository.js";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <EditableText path="home.heroEyebrow" as="span" className="eyebrow" />
          <EditableText path="home.heroTitle" as="h1" className="hero__title" multiline />
          <EditableText path="home.heroSubtitle" as="p" className="hero__subtitle" multiline />
          <div className="hero__actions">
            <Link to="/running" className="btn btn-primary">
              <EditableText path="home.heroPrimaryCta" />
            </Link>
            <Link to="/about" className="btn btn-outline">
              <EditableText path="home.heroSecondaryCta" />
            </Link>
          </div>
        </div>
        <PhotoSlot photo={getPhoto("homeHero")} variant="hero" />
      </div>
    </section>
  );
}

export default Hero;
