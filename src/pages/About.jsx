import PillarsGrid from "../components/PillarsGrid.jsx";
import PhotoSlot from "../components/PhotoSlot.jsx";
import EditableText from "../edit/EditableText.jsx";
import { useSiteContent } from "../edit/siteContentContext.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { getPhoto } from "../data/photosRepository.js";
import "./About.css";

function About() {
  useDocumentTitle("About");
  const { content } = useSiteContent();
  return (
    <>
      <section className="page-header container">
        <EditableText path="about.eyebrow" as="span" className="eyebrow" />
        <EditableText path="about.title" as="h1" />
        <EditableText path="about.lede" as="p" className="page-header__lede" multiline />
      </section>

      <section className="container about__photo">
        <PhotoSlot photo={getPhoto("about")} variant="portrait" />
        <div className="about__body">
          {content.about.body.map((_, index) => (
            <EditableText path={`about.body.${index}`} as="p" multiline key={index} />
          ))}
        </div>
      </section>

      <section className="section section--glacier">
        <div className="container">
          <div className="section-head">
            <div>
              <EditableText path="about.valuesEyebrow" as="span" className="eyebrow" />
              <EditableText path="about.valuesTitle" as="h2" />
            </div>
          </div>
          <div className="values-grid">
            {content.values.map((value, index) => (
              <article className="value-card" key={value.id}>
                <EditableText path={`values.${index}.title`} as="h3" />
                <EditableText path={`values.${index}.description`} as="p" multiline />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <EditableText path="about.hubEyebrow" as="span" className="eyebrow" />
            <EditableText path="about.hubTitle" as="h2" />
          </div>
        </div>
        <PillarsGrid />
      </section>
    </>
  );
}

export default About;
