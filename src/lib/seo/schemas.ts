import { contactInfo } from "@/content/Contact.json";
import { principals } from "@/content/About.json";
import { PAGE_META } from "@/content/search.json";

export const BASE_URL = "https://thaneandreeve.com";
const FIRM_NAME = "Thane & Reeve";
const firm = { "@id": BASE_URL + "/#organization" };
const region = "Northeast United States";

export function authorPath(name: string) {
  if (name === FIRM_NAME) return "/";
  const person = principals.find(p => p.name === name);
  return person ? "/about/" + person.anchor : undefined;
}

function authorRef(name: string) {
  const path = authorPath(name);
  const url = path && BASE_URL + path;
  return { "@type": "Person", "@id": url, name, url };
}

export function siteSchema() {
  const addresses = contactInfo.filter(c => c.icon === "Mail");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...firm,
        "@type": "Organization",
        name: FIRM_NAME,
        legalName: "Thane & Reeve Holdings LLC",
        url: BASE_URL + "/",
        logo: { "@type": "ImageObject", url: BASE_URL + "/favicon.png" },
        image: BASE_URL + "/og-image.png",
        description: PAGE_META.home.description,
        email: addresses[0]?.value,
        founder: principals.filter(p => /founder/i.test(p.role)).map(p => authorRef(p.name)),
        address: { "@type": "PostalAddress", addressLocality: "Boston", addressRegion: "MA", addressCountry: "US" },
        contactPoint: addresses.map(c => ({
          "@type": "ContactPoint", email: c.value, contactType: c.label,
          areaServed: region, availableLanguage: "English",
        })),
        areaServed: region,
        slogan: "Land held. Land managed.",
      },
      {
        "@type": "WebSite", "@id": BASE_URL + "/#website",
        url: BASE_URL + "/", name: FIRM_NAME, publisher: firm, inLanguage: "en-US",
      },
    ],
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${BASE_URL}${item.url}`,
    })),
  };
}

export function serviceSchema(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${BASE_URL}${url}`,
    provider: firm,
    areaServed: region,
  };
}

export function personSchema(person: {
  name: string;
  jobTitle: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    ...authorRef(person.name),
    jobTitle: person.jobTitle,
    description: person.description,
    worksFor: firm,
  };
}

// Project involvement alone does not establish ownership.
export function propertySchema(p: {
  name: string;
  description: string;
  location: string; // "Cambridge, MA"
  assetType: string;
  units?: number;
  url: string;
  image?: string;
}) {
  const [locality, region] = p.location.split(",").map((s) => s.trim());
  const at = p.assetType.toLowerCase();
  const hasHotel = /hotel|lodging/.test(at);
  const hasResidential = /residential|multifamily|home|apartment/.test(at);
  // Mixed-use (e.g. "Hotel + Residential") has no clean schema.org type — use Place.
  const type =
    hasHotel && !hasResidential
      ? "Hotel"
      : hasResidential && !hasHotel
        ? "ApartmentComplex"
        : "Place";
  return {
    "@context": "https://schema.org",
    "@type": type,
    name: p.name,
    description: p.description,
    url: `${BASE_URL}${p.url}`,
    address: {
      "@type": "PostalAddress",
      ...(locality && { addressLocality: locality }),
      ...(region && { addressRegion: region }),
      addressCountry: "US",
    },
    ...(type === "Hotel"
      ? { numberOfRooms: p.units }
      : type === "ApartmentComplex"
        ? { numberOfAccommodationUnits: p.units }
        : {}),
    ...(p.image && { photo: new URL(p.image, BASE_URL).href }),
  };
}

export function articleSchema(article: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  image?: string;
}) {
  const articleUrl = `${BASE_URL}${article.url}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: articleUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
    inLanguage: "en-US",
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: article.author === FIRM_NAME
      ? { ...firm, "@type": "Organization", name: FIRM_NAME, url: BASE_URL + "/" }
      : { ...authorRef(article.author), worksFor: firm },
    publisher: firm,
    ...(article.image && {
      image: new URL(article.image, BASE_URL).href,
    }),
  };
}

export function itemListSchema(
  items: { name: string; url: string; description?: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: `${BASE_URL}${item.url}`,
      ...(item.description && { description: item.description }),
    })),
  };
}
