import PillarsGrid from "../components/PillarsGrid.jsx";
import PhotoSlot from "../components/PhotoSlot.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { getPhoto } from "../data/photosRepository.js";
import values from "../data/values.js";
import "./About.css";

function About() {
  useDocumentTitle("About");
  return (
    <>
      <section className="page-header container">
        <span className="eyebrow">About</span>
        <h1>The Long Run</h1>
        <p className="page-header__lede">
          This is a personal record of building a life around the Berlin 2027
          marathon, the food that supports the training, and the habits that
          quietly decide everything else.
        </p>
      </section>

      <section className="container about__photo">
        <PhotoSlot photo={getPhoto("about")} variant="portrait" />
        <div className="about__body">
          <p>
            The Long Run started as a training log and grew into something
            wider. Chasing a sub-3 hour marathon takes more than mileage — it
            takes sleep, food, and a mind that doesn't quit on a bad day. So
            this site holds all of it: the runs, the recipes, and the notes on
            staying consistent when nothing about it feels dramatic.
          </p>
          <p>
            There's no single finish line here. Just a long run, told in
            public, one week at a time.
          </p>
        </div>
      </section>

      <section className="section section--glacier">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">What I come back to</span>
              <h2>Values</h2>
            </div>
          </div>
          <div className="values-grid">
            {values.map((value) => (
              <article className="value-card" key={value.id}>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-head">
          <div>
            <span className="eyebrow">The hub</span>
            <h2>What this site covers</h2>
          </div>
        </div>
        <PillarsGrid />
      </section>
    </>
  );
}

export default About;
