import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Politique relative aux cookies – Marée" },
      { name: "description", content: "Politique relative aux cookies et stockages locaux de Marée." },
      { name: "robots", content: "index, follow" },
    ],
  }),
  component: Cookies,
});

function Cookies() {
  return (
    <main className="legal-page">
      <a className="legal-back" href="/">← Retour à Marée</a>
      <article className="legal-card">
        <p className="eyebrow">Cookies et stockage local</p>
        <h1>Politique relative aux cookies</h1>

        <h2>Aucun traceur publicitaire</h2>
        <p>
          Marée n’utilise pas de cookies publicitaires, de pixels de suivi ou d’outils d’analyse comportementale.
          Une bannière de consentement n’est donc pas nécessaire pour ces usages.
        </p>

        <h2>Stockage local</h2>
        <p>
          Le navigateur conserve uniquement la progression, les thèmes, les fiches maîtrisées, les cartes maîtrisées
          et les sessions actives dans le localStorage. Ces données restent sur l’appareil de l’utilisateur.
        </p>

        <h2>Service worker</h2>
        <p>
          Le service worker peut mémoriser certains fichiers statiques et une page hors ligne afin d’améliorer
          l’utilisation. Il ne mémorise pas les réponses personnelles ni les données saisies dans les formulaires.
          Vous pouvez retirer ce cache depuis les réglages du site dans votre navigateur.
        </p>

        <h2>Cookies techniques de plateforme</h2>
        <p>
          Si le service d’hébergement ou une intégration de prévisualisation impose des cookies strictement
          techniques, ils sont contrôlés par la plateforme concernée et peuvent varier selon l’environnement.
          Aucun consentement publicitaire supplémentaire n’est requis pour cet usage.
        </p>

        <p className="legal-date">Dernière mise à jour : 12 décembre 2026.</p>
      </article>
    </main>
  );
}
