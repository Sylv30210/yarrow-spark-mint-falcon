import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/mentions-legales")({
  head: () => ({
    meta: [
      { title: "Mentions légales – Marée" },
      { name: "description", content: "Mentions légales et informations d’hébergement de Marée." },
      { name: "robots", content: "index, follow" },
    ],
  }),
  component: MentionsLegales,
});

function MentionsLegales() {
  return (
    <main className="legal-page">
      <a className="legal-back" href="/">← Retour à Marée</a>
      <article className="legal-card">
        <p className="eyebrow">Informations juridiques</p>
        <h1>Mentions légales</h1>

        <h2>Éditeur</h2>
        <p>
          <strong>Nom public :</strong> Sylvain Lecoeuvre<br />
          <strong>Adresse postale :</strong> à compléter<br />
          <strong>Téléphone :</strong> à compléter<br />
          <strong>E-mail de contact :</strong> à compléter<br />
          <strong>Statut juridique :</strong> à compléter
        </p>

        <h2>Hébergement</h2>
        <p>
          Le déploiement public de l’application utilise Vercel Inc. Les informations contractuelles exactes
          disponibles pour le compte peuvent être consultées depuis le tableau de bord Vercel.
        </p>

        <h2>Propriété intellectuelle</h2>
        <p>
          L’identité graphique, le logo, les textes d’interface et les fonctionnalités propres à Marée
          appartiennent à leur éditeur. Les contenus historiques sont présentés à des fins pédagogiques.
        </p>

        <h2>Responsabilité</h2>
        <p>
          L’application aide à la révision mais ne remplace pas le cours ou les documents officiels remis
          par l’établissement.
        </p>

        <p className="legal-date">Dernière mise à jour : 12 décembre 2026.</p>
      </article>
    </main>
  );
}
