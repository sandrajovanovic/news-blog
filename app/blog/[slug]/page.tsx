import { getArticle } from "@/lib/sanity";

export const revalidate = 60; // <-- ovo je ISR: refresh svakih 60s

export default async function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  // fetch članka iz Sanity
  const article = await getArticle(params.slug);

  if (!article) {
    return <p>Članak nije pronađen</p>;
  }

  return (
    <main>
      <h1>{article.title}</h1>
      <p>{article.content}</p>
    </main>
  );
}
