import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [
      { title: "Page introuvable – Marée" },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: NotFound,
});

function NotFound() {
  return (
    <main className="legal-page">
      <article className="legal-card legal-not-found">
        <p className="eyebrow">Erreur 404</p>
        <h1>Cette page n’existe pas</h1>
        <p>Le lien est peut-être ancien ou incomplet.</p>
        <a className="button" href="/">Retourner à Marée</a>
      </article>
    </main>
  );
}
