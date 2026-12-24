/**
 * Photo slots for the public site.
 *
 * This is the one place to drop in Fabio's own pictures.
 *
 * How to fill a slot:
 * 1. Put the image in `public/photos/` (create the folder if needed).
 * 2. Set `src` to the public path, for example `"/photos/home-hero.jpg"`.
 * 3. Write a short `alt` describing what is in the photo.
 * 4. Optional: set `objectPosition` if the crop needs to favor a person
 *    or horizon, for example `"78% 55%"`.
 *
 * Leave `src` empty (`""`) to show the bright placeholder. Do not put
 * stock scenery in these slots.
 *
 * Page slots: homeHero, running, cooking, blog, about
 * Card slots: recipes[slug], posts[slug]
 */

const empty = (label) => ({ src: "", alt: "", label });

const photos = {
  homeHero: empty("Home hero"),
  running: empty("Running"),
  cooking: empty("Cooking"),
  blog: empty("Blog"),
  about: empty("About"),

  recipes: {
    "brown-butter-miso-pasta": empty("Brown butter miso pasta"),
    "sheet-pan-harissa-chicken-squash": empty("Sheet-pan harissa chicken & squash"),
    "charred-corn-black-bean-salad": empty("Charred corn & black bean salad"),
  },

  posts: {
    "twelve-weeks-of-consistency": empty("Twelve weeks of consistency"),
    "the-4am-alarm-isnt-the-hard-part": empty("The 4am alarm"),
    "cooking-the-night-before-long-runs": empty("Cooking the night before long runs"),
  },
};

export default photos;
