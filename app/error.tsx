'use client';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="container container--narrow page text-center">
      <h1>Une erreur est survenue</h1>
      <p>Merci de réessayer dans un instant.</p>
      <button type="button" className="button" onClick={reset}>Réessayer</button>
    </div>
  );
}
