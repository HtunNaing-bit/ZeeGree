import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const publicDir = join(root, "public");

function walk(dir, files = []) {
  if (!existsSync(dir)) return files;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function extractObject(source, name) {
  const start = source.indexOf(`export const ${name}`);
  if (start < 0) throw new Error(`Missing ${name}`);
  const open = source.indexOf("{", start);
  let depth = 0;
  for (let index = open; index < source.length; index += 1) {
    if (source[index] === "{") depth += 1;
    if (source[index] === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(open, index + 1);
    }
  }
  throw new Error(`Unclosed ${name}`);
}

const registry = readFileSync(join(root, "src/data/image-registry.ts"), "utf8");
const productsSource = readFileSync(join(root, "src/data/products.ts"), "utf8");
const verifiedBlock = extractObject(registry, "VERIFIED_PRODUCT_IMAGES");
const categoryBlock = extractObject(registry, "CATEGORY_PHOTOS");

const verified = [...verifiedBlock.matchAll(/"([^"]+)": \[([\s\S]*?)\]/g)].map((match) => ({
  slug: match[1],
  images: [...match[2].matchAll(/"([^"]+)"/g)].map((item) => item[1]),
}));
const categories = [...categoryBlock.matchAll(/"?([\w-]+)"?:\s*"([^"]+)"/g)].map((match) => ({
  slug: match[1],
  image: match[2],
}));
const productSlugs = [...productsSource.matchAll(/\n    slug: "([^"]+)"/g)].map((match) => match[1]);

const illustrations = walk(join(publicDir, "images")).filter((file) =>
  /fallbacks|category-icons|placeholder\.svg|\.svg$/i.test(file),
);

const requiredDirs = [
  "images/categories",
  "images/products",
  "images/campaigns",
  "images/collections",
  "images/local-mart",
];
const missingDirs = requiredDirs.filter((dir) => !existsSync(join(publicDir, dir)));

const missingFiles = [];
const illustrationMappings = [];
for (const item of verified) {
  for (const src of item.images) {
    if (src.endsWith(".svg") || src.includes("/fallbacks/") || src.includes("/category-icons/")) {
      illustrationMappings.push(`${item.slug}: ${src}`);
    }
    if (!existsSync(join(publicDir, src.replace(/^\//, "")))) missingFiles.push(src);
  }
}
for (const item of categories) {
  if (item.image.endsWith(".svg")) illustrationMappings.push(`${item.slug}: ${item.image}`);
  if (!existsSync(join(publicDir, item.image.replace(/^\//, "")))) missingFiles.push(item.image);
}

const verifiedSlugs = new Set(verified.map((item) => item.slug));
const missingProducts = productSlugs.filter((slug) => !verifiedSlugs.has(slug));
const duplicateProductImages = [];
const seen = new Map();
for (const item of verified) {
  for (const src of item.images) {
    const previous = seen.get(src);
    if (previous) duplicateProductImages.push(`${previous} and ${item.slug}: ${src}`);
    else seen.set(src, item.slug);
  }
}

const summary = {
  totalProducts: productSlugs.length,
  productsWithVerifiedPhotography: verified.length,
  productsMissingPhotography: missingProducts.length,
  totalCategories: categories.length,
  categoriesWithVerifiedImagery: categories.filter((item) =>
    existsSync(join(publicDir, item.image.replace(/^\//, ""))),
  ).length,
  illustrationFilesRemaining: illustrations.map((file) => file.replace(publicDir, "")),
  missingDirs,
  missingFiles,
  illustrationMappings,
  duplicateProductImages,
  missingProductSlugs: missingProducts,
};

console.log(JSON.stringify(summary, null, 2));

if (
  illustrations.length ||
  missingDirs.length ||
  missingFiles.length ||
  illustrationMappings.length
) {
  process.exitCode = 1;
}
