import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import PillarsGrid from "../components/PillarsGrid.jsx";
import RunCard from "../components/RunCard.jsx";
import RecipeCard from "../components/RecipeCard.jsx";
import FeaturedPost from "../components/FeaturedPost.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { getLatestRuns } from "../data/latestRunsRepository.js";
import { getAllRecipes } from "../data/recipesRepository.js";
import { getAllPosts } from "../data/postsRepository.js";
import values from "../data/values.js";

function Home() {
  useDocumentTitle();
  const latestRuns = getLatestRuns(3);
  const latestRecipes = getAllRecipes().slice(0, 3);
  const latestPost = getAllPosts()[0];

  return (
    <>
      <Hero />

      <section className="section section--glacier">
        <div className="container">
          <SectionHeader eyebrow="What holds the work" title="Five values" />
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
        <SectionHeader
          eyebrow="The hub"
          title="Running, cooking, writing, and the rest"
        />
        <PillarsGrid />
      </section>

      <section className="section container">
        <SectionHeader
          eyebrow="Training log"
          title="Latest runs"
          linkTo="/running"
          linkLabel="See all runs"
        />
        <div className="card-grid">
          {latestRuns.map((run) => (
            <RunCard run={run} key={run.id} />
          ))}
        </div>
      </section>

      <section className="section section--glacier">
        <div className="container">
          <SectionHeader
            eyebrow="From the kitchen"
            title="Latest recipes"
            linkTo="/cooking"
            linkLabel="See all recipes"
          />
          <div className="card-grid">
            {latestRecipes.map((recipe) => (
              <RecipeCard recipe={recipe} key={recipe.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeader
          eyebrow="From the blog"
          title="Latest post"
          linkTo="/blog"
          linkLabel="See all posts"
        />
        <FeaturedPost post={latestPost} />
      </section>

      <section className="section container">
        <SectionHeader eyebrow="About" title="A whole-life record" />
        <p className="page-header__lede">
          The Long Run is a public notebook for the Berlin 2027 build and
          everything that makes that build possible.
        </p>
        <Link to="/about" className="btn btn-outline">
          Read the about page
        </Link>
      </section>
    </>
  );
}

export default Home;
