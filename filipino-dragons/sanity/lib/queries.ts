import { groq } from "next-sanity";

export const EVENTS_QUERY = groq`*[_type == "event"] | order(date desc) {
  "id": coalesce(slug.current, _id),
  title,
  date,
  "coverImage": coverImage.asset->url,
  "photos": photos[].asset->url
}`;

export const TEAM_MEMBERS_QUERY = groq`*[_type == "teamMember"] | order(order asc, name asc) {
  _id,
  name,
  role,
  category,
  "image": image.asset->url
}`;

export const TESTIMONIALS_QUERY = groq`*[_type == "testimonial"] | order(order asc) {
  _id,
  quote,
  author,
  joined
}`;

export const COACH_QUERY = groq`*[_type == "coach"][0] {
  name,
  subtitle,
  "image": image.asset->url,
  introQuote,
  bioParagraphs,
  tagline
}`;

export const SPONSORS_QUERY = groq`*[_type == "sponsor"] | order(order asc, name asc) {
  _id,
  name,
  category,
  "logo": logo.asset->url,
  link
}`;

export const TRAINING_SESSIONS_QUERY = groq`*[_type == "trainingSession"] | order(order asc) {
  "id": _id,
  title,
  days,
  type,
  tag,
  description,
  "image": image.asset->url
}`;

export const SITE_SETTINGS_QUERY = groq`*[_type == "siteSettings" && _id == "siteSettings"][0] {
  "heroImage": heroImage.asset->url,
  youtubeVideoUrl,
  ibmEventDate,
  ibmEventLocation,
  "ibmPosterImage": ibmPosterImage.asset->url,
  ibmThemeTitle,
  ibmThemeSubtitle,
  ibmThemeDescription,
  "ibmShirtImage": ibmShirtImage.asset->url,
  ibmEntryDeadline,
  ibmRegistrationUrl,
  "ibmRulesPdfUrl": ibmRulesPdf.asset->url
}`;

export const NAV_PAGES_QUERY = groq`*[_type == "page" && showInNavbar == true] | order(navOrder asc, title asc) {
  "label": coalesce(navLabel, title),
  "href": "/" + slug.current
}`;

export const ALL_PAGE_SLUGS_QUERY = groq`*[_type == "page" && defined(slug.current)] {
  "slug": slug.current
}`;

export const PAGE_BY_SLUG_QUERY = groq`*[_type == "page" && slug.current == $slug][0] {
  title,
  "slug": slug.current,
  heroEyebrow,
  heroHighlight,
  heroSubtitle,
  "heroImage": heroImage.asset->url,
  sections[] {
    _key,
    _type,
    heading,
    eyebrow,
    body,
    description,
    primaryLabel,
    primaryUrl,
    secondaryLabel,
    secondaryUrl,
    cards[] {
      _key,
      tag,
      title,
      description,
      "image": image.asset->url,
      linkLabel,
      linkUrl
    },
    images[] {
      _key,
      caption,
      "url": asset->url
    }
  }
}`;
