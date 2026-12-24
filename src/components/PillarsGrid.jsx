import { Link } from "react-router-dom";
import pillars from "../data/pillars.js";
import { getPhoto } from "../data/photosRepository.js";
import EditableText from "../edit/EditableText.jsx";
import PhotoSlot from "./PhotoSlot.jsx";
import "./PillarsGrid.css";

function PillarsGrid() {
  return (
    <div className="pillars-grid">
      {pillars.map((pillar, index) => (
        <Link to={pillar.path} key={pillar.id} className="pillar">
          <PhotoSlot photo={getPhoto(pillar.photoSlot)} variant="card" />
          <div className="pillar__body">
            <EditableText path={`pillars.${index}.label`} as="span" className="eyebrow" />
            <EditableText path={`pillars.${index}.title`} as="h3" className="pillar__title" />
            <EditableText
              path={`pillars.${index}.description`}
              as="p"
              className="pillar__description"
              multiline
            />
            <span className="link-more">
              <EditableText path={`pillars.${index}.cta`} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default PillarsGrid;
