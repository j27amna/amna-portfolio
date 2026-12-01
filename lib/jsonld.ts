import { site } from "./site";

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      jobTitle: site.jobTitle,
      email: site.email,
      url: site.url,
      alumniOf: { "@type": "CollegeOrUniversity", name: site.alumniOf },
      sameAs: [site.github, site.linkedin],
      knowsAbout: site.keywords.split(", "),
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, description: site.description, inLanguage: "en" },
  ],
};
