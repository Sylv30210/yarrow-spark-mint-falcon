import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/confidentialite")({
  head: () => ({
    meta: [
      { title: "Politique de confidentialité – Marée" },
      { name: "description", content: "Informations sur les données utilisées par l’application Marée." },
      { name: "robots", content: "index, follow" },
    ],
  }),
  component: Confidentialite,
});

function Confidentialite() {
  return (
    <main className="legal-page">
      <a className="legal-back" href="/">← Retour à Marée</a>
      <article className="legal-card">
        <p className="eyebrow">Protection des données</p>
        <h1>Politique de confidentialité</h1>
        <p>Marée est une application de révision qui fonctionne principalement dans le navigateur.</p>

        <h2>Données enregistrées</h2>
        <p>
          La progression pédagogique, le thème choisi et les sessions en cours sont enregistrés dans le
          localStorage de votre navigateur. Ils servent uniquement à mémoriser votre utilisation sur cet appareil.
        </p>
        <ul>
          <li>Aucun nom, adresse e-mail ou mot de passe n’est demandé par les fonctionnalités de révision.</li>
          <li>Aucune donnée de révision n’est envoyée vers une base personnelle de Marée.</li>
          <li>Vous pouvez supprimer les données enregistrées en effaçant les données du site dans votre navigateur.</li>
        </ul>

        <h2>Cookies et stockage</h2>
        <p>
          L’application n’utilise aucun cookie publicitaire ni traceur analytique soumis au consentement.
          Le stockage local de la progression n’est pas un cookie publicitaire.
        </p>

        <h2>Scripts tiers et réseau</h2>
        <p>
          Une intégration de la plateforme d’application peut charger un script externe destiné à la prévisualisation
          ou à l’interface du service d’hébergement. Marée n’ajoute aucun outil publicitaire ou statistique propriétaire.
        </p>

        <h2>Hébergement</h2>
        <p>
          Le site est hébergé sur Vercel. Les traitements techniques de livraison peuvent entraîner le traitement
          d’informations réseau standard telles que l’adresse IP et les journaux d’accès.
        </p>

        <h2>Vos choix</h2>
        <p>
          Vous pouvez à tout moment supprimer la progression depuis les réglages de votre navigateur, ou désactiver
          le service worker hors ligne.
        </p>

        <h2>Coordonnées de l’éditeur</h2>
        <p>
          Éditeur annoncé : Sylvain Lecoeuvre. Adresse postale, téléphone et forme juridique : à compléter avant
          toute obligation légale applicable.
        </p>

        <p className="legal-date">Dernière mise à jour : 12 décembre 2026.</p>
      </article>
    </main>
  );
}
