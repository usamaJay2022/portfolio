export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  name,
  role,
  headline,
  summary,
  email,
  phone,
  linkedin,
  resume,
  metaTitle,
  metaDescription,
  ogImage
}`;

export const servicesQuery = `*[_type == "service"] | order(order asc, title asc){
  title,
  "slug": slug.current,
  summary,
  details,
  metaTitle,
  metaDescription
}`;

export const caseStudiesQuery = `*[_type == "caseStudy"] | order(title asc){
  title,
  "slug": slug.current,
  type,
  summary,
  impact,
  stack,
  coverImage,
  body,
  metaTitle,
  metaDescription
}`;

export const testimonialsQuery = `*[_type == "testimonial"] | order(_createdAt desc){
  name,
  source,
  quote
}`;

export const postsQuery = `*[_type == "post"] | order(publishedAt desc){
  title,
  "slug": slug.current,
  summary,
  publishedAt,
  coverImage,
  body,
  metaTitle,
  metaDescription
}`;
