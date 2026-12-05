/** Avertissement affiché sur les pages légales tant qu'elles n'ont pas été validées. */
export function LegalDraftNotice() {
  return (
    <p className="draft-notice" role="note">
      Brouillon à compléter et à faire valider par un professionnel du droit avant la mise en ligne. Les mentions entre
      crochets doivent être renseignées.
    </p>
  );
}
