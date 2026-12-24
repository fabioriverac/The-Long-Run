import published from "./siteContent.json" with { type: "json" };

export const SITE_CONTENT_PATH = "src/data/siteContent.json";

export function cloneContent(content) {
  return JSON.parse(JSON.stringify(content));
}

export function getPublishedContent() {
  return cloneContent(published);
}

export function getPath(source, path) {
  return String(path)
    .split(".")
    .reduce((current, key) => (current == null ? undefined : current[key]), source);
}

export function setPath(source, path, value) {
  const next = cloneContent(source);
  const keys = String(path).split(".");
  let cursor = next;
  for (let i = 0; i < keys.length - 1; i += 1) {
    const key = keys[i];
    if (cursor[key] == null || typeof cursor[key] !== "object") {
      cursor[key] = /^\d+$/.test(keys[i + 1]) ? [] : {};
    }
    cursor = cursor[key];
  }
  cursor[keys[keys.length - 1]] = value;
  return next;
}

function walkStrings(value, visit, path = "") {
  if (typeof value === "string") {
    visit(path, value);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => walkStrings(item, visit, path ? `${path}.${index}` : String(index)));
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      walkStrings(child, visit, path ? `${path}.${key}` : key);
    }
  }
}

export function listEditablePaths(content) {
  const paths = [];
  walkStrings(content, (path) => {
    if (path.endsWith(".id") || path.endsWith(".slug") || path === "site.name") return;
    if (/\.(date|readTime|time|category)$/.test(path)) return;
    paths.push(path);
  });
  return paths;
}

export function countContentChanges(before, after) {
  let count = 0;
  const paths = new Set([...listEditablePaths(before), ...listEditablePaths(after)]);
  for (const path of paths) {
    if (getPath(before, path) !== getPath(after, path)) count += 1;
  }
  return count;
}

function sameShape(template, value, path = "content") {
  if (typeof template === "string") {
    if (typeof value !== "string") {
      throw new Error(`${path} must stay text.`);
    }
    if (value.length > 8000) {
      throw new Error(`${path} is too long.`);
    }
    return;
  }
  if (Array.isArray(template)) {
    if (!Array.isArray(value) || value.length !== template.length) {
      throw new Error(`${path} must keep the same number of items.`);
    }
    template.forEach((item, index) => sameShape(item, value[index], `${path}.${index}`));
    return;
  }
  if (template && typeof template === "object") {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new Error(`${path} is missing.`);
    }
    const templateKeys = Object.keys(template).sort();
    const valueKeys = Object.keys(value).sort();
    if (templateKeys.join("|") !== valueKeys.join("|")) {
      throw new Error(`${path} has unexpected fields.`);
    }
    for (const key of templateKeys) {
      sameShape(template[key], value[key], `${path}.${key}`);
    }
  }
}

export function validateSiteContent(content, template = published) {
  sameShape(template, content);
  if (content.site?.name !== template.site.name) {
    throw new Error("The site name stays The Long Run.");
  }
  for (const [index, post] of template.posts.entries()) {
    if (content.posts[index].slug !== post.slug || content.posts[index].id !== post.id) {
      throw new Error("Post addresses cannot change from Edit Mode.");
    }
  }
  for (const [index, recipe] of template.recipes.entries()) {
    if (content.recipes[index].slug !== recipe.slug || content.recipes[index].id !== recipe.id) {
      throw new Error("Recipe addresses cannot change from Edit Mode.");
    }
  }
  return content;
}

export function serializeSiteContent(content) {
  return `${JSON.stringify(content, null, 2)}\n`;
}
