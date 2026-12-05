import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container container--narrow page text-center">
      <p className="eyebrow">Erreur 404</p>
      <h1>Page introuvable</h1>
      <p>La page que tu cherches n’existe pas ou a été déplacée.</p>
      <Link className="button" href="/boutique">Retour à la boutique</Link>
    </div>
  );
}
