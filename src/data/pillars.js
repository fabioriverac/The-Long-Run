import siteContent from "./siteContent.json" with { type: "json" };

const photoSlots = {
  running: "running",
  cooking: "cooking",
  blog: "blog",
  about: "about",
};

const paths = {
  running: "/running",
  cooking: "/cooking",
  blog: "/blog",
  about: "/about",
};

const pillars = siteContent.pillars.map((pillar) => ({
  ...pillar,
  path: paths[pillar.id],
  photoSlot: photoSlots[pillar.id],
}));

export default pillars;
