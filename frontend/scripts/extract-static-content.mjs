// Dumps the static content config to JSON so the backend can seed from it.
// Loaded through Vite rather than plain Node so that "@/..." aliases and
// import.meta.env.BASE_URL resolve exactly as they do in the app.
import { createServer } from "vite";
import { writeFileSync } from "node:fs";

const server = await createServer({
  configFile: "./vite.config.js",
  mode: "production",          // BASE_URL "/" — the live site's paths
  server: { middlewareMode: true },
  logLevel: "error",
});

const load = (p) => server.ssrLoadModule(p);

const resources = await load("/src/config/resources-data.js");
const careers = await load("/src/config/careers-data.js");
const media = await load("/src/config/media-data.js");

writeFileSync(
  process.argv[2],
  JSON.stringify(
    {
      blogs: resources.blogs,
      caseStudies: resources.caseStudies,
      vacancies: careers.vacancies.items,
      galleryYears: media.galleryYears,
      samparkIssues: media.samparkIssues,
    },
    null,
    2
  )
);

await server.close();
console.log("ok");
