import { Link } from "react-router-dom";
import pillars from "../data/pillars.js";
import { getPhoto } from "../data/photosRepository.js";
import PhotoSlot from "./PhotoSlot.jsx";
import "./PillarsGrid.css";

function PillarsGrid() {
  return (
    <div className="pillars-grid">
      {pillars.map((pillar) => (
        <Link to={pillar.path} key={pillar.id} className="pillar">
          <PhotoSlot photo={getPhoto(pillar.photoSlot)} variant="card" />
          <div className="pillar__body">
            <span className="eyebrow">{pillar.label}</span>
            <h3 className="pillar__title">{pillar.title}</h3>
            <p className="pillar__description">{pillar.description}</p>
            <span className="link-more">{pillar.cta}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default PillarsGrid;
