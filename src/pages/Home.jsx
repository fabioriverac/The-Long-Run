import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import SectionHeader from "../components/SectionHeader.jsx";
import PillarsGrid from "../components/PillarsGrid.jsx";
import RunCard from "../components/RunCard.jsx";
import RecipeCard from "../components/RecipeCard.jsx";
import FeaturedPost from "../components/FeaturedPost.jsx";
import EditableText from "../edit/EditableText.jsx";
import { useSiteContent } from "../edit/siteContentContext.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { getLatestRuns } from "../data/latestRunsRepository.js";

function Home() {
  useDocumentTitle();
  const { content } = useSiteContent();
  const latestRuns = getLatestRuns(3);
  const latestRecipes = content.recipes.slice(0, 3);
  const latestPost = content.posts[0];

  return (
    <>
      <Hero />

      <section className="section section--glacier">
        <div className="container">
          <SectionHeader eyebrowPath="home.valuesEyebrow" titlePath="home.valuesTitle" />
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
        <SectionHeader eyebrowPath="home.hubEyebrow" titlePath="home.hubTitle" />
        <PillarsGrid />
      </section>

      <section className="section container">
        <SectionHeader
          eyebrowPath="home.runsEyebrow"
          titlePath="home.runsTitle"
          linkTo="/running"
          linkPath="home.runsLink"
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
            eyebrowPath="home.recipesEyebrow"
            titlePath="home.recipesTitle"
            linkTo="/cooking"
            linkPath="home.recipesLink"
          />
          <div className="card-grid">
            {latestRecipes.map((recipe, index) => (
              <RecipeCard recipe={recipe} index={index} key={recipe.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeader
          eyebrowPath="home.blogEyebrow"
          titlePath="home.blogTitle"
          linkTo="/blog"
          linkPath="home.blogLink"
        />
        <FeaturedPost post={latestPost} index={0} />
      </section>

      <section className="section container">
        <SectionHeader eyebrowPath="home.aboutEyebrow" titlePath="home.aboutTitle" />
        <EditableText path="home.aboutBody" as="p" className="page-header__lede" multiline />
        <Link to="/about" className="btn btn-outline">
          <EditableText path="home.aboutCta" />
        </Link>
      </section>
    </>
  );
}

export default Home;
