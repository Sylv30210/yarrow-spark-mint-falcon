import type { ErrorComponentProps } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";

const FALLBACK_MESSAGE = "Une erreur inattendue s’est produite. Vous pouvez recharger la page.";

function errorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === "string" && error) return error;
  return FALLBACK_MESSAGE;
}

export function AppErrorComponent({ error }: ErrorComponentProps) {
  return (
    <main
      className="legal-page"
    >
      <article className="legal-card legal-not-found">
        <span aria-hidden="true">
          <TriangleAlert className="size-10" strokeWidth={1.8} />
        </span>
        <h1>Impossible d’afficher cette page</h1>
        <p>{errorMessage(error)}</p>
        <a className="button" href="/">Retourner à Marée</a>
      </article>
    </main>
  );
}
