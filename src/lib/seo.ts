import { profile, socials, codingProfiles, education } from "@/data/portfolio";

/** Preferred canonical origin for the portfolio. Change here only. */
export const siteUrl = "https://jaszportfolio.vercel.app";

export const canonical = (path: string) => `${siteUrl}${path === "/" ? "" : path}`;

type PageSeo = {
  path: string;
  title: string;
  description: string;
  noIndex?: boolean;
};

/** Builds unique title/description/robots/canonical/OG/Twitter metadata for a page. */
export const pageSeo = ({ path, title, description, noIndex = false }: PageSeo) => {
  const url = canonical(path);
  const image = `${siteUrl}/profile.jpg`;
  const robotsContent = noIndex
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "author", content: profile.fullName },
      { name: "robots", content: robotsContent },
      { name: "googlebot", content: robotsContent },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { property: "og:site_name", content: `${profile.fullName} — Portfolio` },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: `${profile.fullName} — B.Tech CSE Student` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
};

/** Schema.org Person structured data describing Jaswant Yuvarajan. */
export const personJsonLd = () =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: profile.fullName,
    alternateName: profile.name,
    url: siteUrl,
    mainEntityOfPage: siteUrl,
    image: `${siteUrl}/profile.jpg`,
    jobTitle: profile.jobTitle,
    description: profile.seoDescription,
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education[0]?.org ?? "Amrita Vishwa Vidyapeetham, Chennai",
    },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Amrita Vishwa Vidyapeetham, Chennai",
    },
    knowsAbout: [
      "Full-Stack Web Development",
      "JavaScript",
      "TypeScript",
      "React",
      "Java",
      "C",
      "Data Structures and Algorithms",
      "Software Testing",
      "AI Agents & Workflow Automation",
    ],
    sameAs: [
      ...socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
      ...codingProfiles.map((p) => p.href),
    ].filter((href, i, all) => all.indexOf(href) === i),
  });

export const aboutProfileJsonLd = () =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: canonical("/about"),
    name: `About ${profile.fullName}`,
    description: profile.intro,
    mainEntity: JSON.parse(personJsonLd()),
  });

export const websiteJsonLd = () =>
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: `${profile.fullName} — Portfolio`,
    url: siteUrl,
    author: { "@id": `${siteUrl}/#person` },
    publisher: { "@id": `${siteUrl}/#person` },
  });
