/** Shown on the legal pages until a lawyer has reviewed them. */
export function DraftNote() {
  return (
    <p role="note" data-placeholder="Legal draft" className="rounded-xl border border-gold/60 bg-sand px-4 py-3 text-[0.95rem] text-navy">
      <strong className="font-medium">Draft, to be reviewed by a lawyer.</strong> This plain-language text is a starting point and is not yet final.
    </p>
  );
}
