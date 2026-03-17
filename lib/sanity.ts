import { createClient } from "next-sanity";

const client = createClient({
  projectId: "tvoj_project_id", // ovde stavi svoj Sanity project ID
  dataset: "production",
  useCdn: true, // CDN = brži fetch
});

export async function getArticle(slug: string) {
  return client.fetch(
    `*[_type == "article" && slug.current == $slug][0]{
      title,
      slug,
      content,
      "imageUrl": mainImage.asset->url
    }`,
    { slug },
  );
}

export async function getAllArticles() {
  return client.fetch(
    `*[_type == "article"]{
      title,
      slug,
      "imageUrl": mainImage.asset->url
    }`,
  );
}
