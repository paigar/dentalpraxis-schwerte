import lume from "lume/mod.ts";
import sitemap from "lume/plugins/sitemap.ts";
import date from "lume/plugins/date.ts";
import postcss from "lume/plugins/postcss.ts";
import favicon from "lume/plugins/favicon.ts";
import nesting from "npm:postcss-nesting";

const site = lume({
  src: "./src",
  location: new URL("https://www.dentalpraxis-schwerte.de"),
});

site.use(postcss({
  plugins: [nesting()],
}));
site.use(date());
site.use(sitemap());
site.use(favicon({
  input: "/assets/favicon.svg",
}));

// Partial CSS files — imported from styles.css via postcss-import,
// should NOT be output as standalone files.
site.ignore(
  "/css/tokens.css",
  "/css/base.css",
  "/css/layouts.css",
  "/css/components.css",
  "/css/pages.css",
  "/css/fonts.css",
);

site.copy("assets");

export default site;
