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
  homeHero: {
    src: "/photos/home-hero.jpg",
    alt: "Fabio standing with arms open on a sunlit mountain ridge above a wide valley",
    label: "Home hero",
    objectPosition: "78% 58%",
  },
  running: {
    src: "/photos/running.jpg",
    alt: "A person standing on a dark volcanic lake shoreline with Ometepe volcano behind",
    label: "Running",
    objectPosition: "50% 48%",
  },
  cooking: empty("Cooking"),
  blog: {
    src: "/photos/blog.jpg",
    alt: "Ometepe volcano above the lake and shoreline under a bright sky",
    label: "Blog",
    objectPosition: "50% 42%",
  },
  about: {
    src: "/photos/about.jpg",
    alt: "Fabio from behind in a blue cap and Hard work beats talent shirt, looking over a valley",
    label: "About",
    objectPosition: "28% 38%",
  },

  recipes: {
    "brown-butter-miso-pasta": empty("Brown butter miso pasta"),
    "sheet-pan-harissa-chicken-squash": empty("Sheet-pan harissa chicken & squash"),
    "charred-corn-black-bean-salad": empty("Charred corn & black bean salad"),
  },

  posts: {
    "twelve-weeks-of-consistency": {
      src: "/photos/post-twelve-weeks.jpg",
      alt: "A hiker descending a grassy ridge into a green valley",
      label: "Twelve weeks of consistency",
      objectPosition: "32% 72%",
    },
    "the-4am-alarm-isnt-the-hard-part": {
      src: "/photos/post-4am-alarm.jpg",
      alt: "Wide sunlit valley panorama from a mountain ridge, with two hikers at the edge",
      label: "The 4am alarm",
      objectPosition: "55% 62%",
    },
    "cooking-the-night-before-long-runs": {
      src: "/photos/post-night-before.jpg",
      alt: "Two people walking a dark shoreline toward a volcano under an open sky",
      label: "Cooking the night before long runs",
      objectPosition: "50% 42%",
    },
  },
};

export default photos;
