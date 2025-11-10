const SITE_URL = "https://arcleaning.sk";
const LEGAL_ROUTES = [
  "/reklamacny-poriadok",
  "/ochrana-osobnych-udajov",
  "/vseobecne-obchodne-podmienky",
];

const imageEntries = [
  {
    path: "/logo.png",
    title: "AR Cleaning Logo",
    caption: "AR Cleaning - Profesionálne tepovanie",
  },
  {
    path: "/picture-before x after/1. pic.jpeg",
    title: "Tepovanie koberca pred a po",
    caption: "Výsledky tepovanie koberca - pred a po",
  },
  {
    path: "/picture-before x after/2. pic.jpeg",
    title: "Komerčný koberec čistenie",
    caption: "Čistenie komerčného koberca - odstránenie škvŕn",
  },
  {
    path: "/picture-before x after/3. pic.jpg",
    title: "Tepovanie sedačky pred a po",
    caption: "Dramatické obnovenie znečistenej sedačky",
  },
  {
    path: "/picture-before x after/4. pic.JPG",
    title: "Čistenie autosedačiek",
    caption: "Profesionálne čistenie látkových autosedačiek",
  },
];

const homeImages = imageEntries.map(({ path, ...rest }) => ({
  ...rest,
  loc: new URL(path, SITE_URL),
}));

const generatedAt = new Date().toISOString();
const robotsTemplate = [
  "User-agent: *",
  "Allow: /",
  "",
  "# Disallow admin pages if any exist",
  "Disallow: /admin/",
  "Disallow: /private/",
  "",
  "# Allow important pages",
  ...LEGAL_ROUTES.map((route) => `Allow: ${route}`),
  "",
  "# Sitemap location",
  `Sitemap: ${SITE_URL}/sitemap.xml`,
  "",
  "# Crawl delay (optional)",
  "Crawl-delay: 1",
].join("\n");

/** @type {import('next-sitemap').IConfig} */
const config = {
  siteUrl: SITE_URL,
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: "monthly",
  priority: 0.3,
  autoLastmod: false,
  exclude: ["/dakujeme", "/rezervacia", ...LEGAL_ROUTES],
  transform: async (_config, path) => {
    if (path === "/") {
      return {
        loc: path,
        lastmod: generatedAt,
        changefreq: "weekly",
        priority: 1.0,
        images: homeImages,
      };
    }

    const isLegalRoute = LEGAL_ROUTES.includes(path);

    return {
      loc: path,
      lastmod: generatedAt,
      changefreq: isLegalRoute ? "monthly" : _config.changefreq ?? "monthly",
      priority: isLegalRoute ? 0.3 : _config.priority ?? 0.5,
    };
  },
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: ["/", ...LEGAL_ROUTES],
        disallow: ["/admin/", "/private/"],
        crawlDelay: 1,
      },
    ],
    transformRobotsTxt: async () => robotsTemplate,
  },
};

module.exports = config;
