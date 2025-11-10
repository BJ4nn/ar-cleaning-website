import { access, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const DIST_DIR = path.join(process.cwd(), ".next");
const ROUTES_MANIFEST_PATH = path.join(DIST_DIR, "routes-manifest.json");
const BUILD_MANIFEST_PATH = path.join(DIST_DIR, "build-manifest.json");

async function fileExists(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function ensureBuildManifest() {
  const hasRoutesManifest = await fileExists(ROUTES_MANIFEST_PATH);

  if (!hasRoutesManifest) {
    throw new Error("Missing .next/routes-manifest.json. Run `npm run build` before generating the sitemap.");
  }

  if (await fileExists(BUILD_MANIFEST_PATH)) {
    return;
  }

  const routesManifest = JSON.parse(await readFile(ROUTES_MANIFEST_PATH, "utf8"));
  const pageMap = Object.create(null);

  for (const route of routesManifest.staticRoutes ?? []) {
    pageMap[route.page] = [];
  }

  for (const route of routesManifest.dynamicRoutes ?? []) {
    pageMap[route.page] = [];
  }

  for (const requiredPage of ["/_app", "/_error", "/_document"]) {
    if (!pageMap[requiredPage]) {
      pageMap[requiredPage] = [];
    }
  }

  const buildManifest = {
    polyfillFiles: [],
    devFiles: [],
    ampDevFiles: [],
    lowPriorityFiles: [],
    pages: pageMap,
    ampFirstPages: [],
  };

  await writeFile(BUILD_MANIFEST_PATH, JSON.stringify(buildManifest, null, 2));
  console.log("Generated fallback .next/build-manifest.json for next-sitemap");
}

ensureBuildManifest().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
