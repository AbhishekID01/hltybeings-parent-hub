/** FOMO close strip shown near the bottom of /plans. */
export function FomoStrip() {
  return (
    <div className="rounded-3xl border-2 border-primary/30 bg-gradient-to-br from-primary-soft via-card to-mint/30 px-6 py-7 text-center shadow-pop">
      <p className="font-display text-xl font-bold text-foreground sm:text-2xl">
        2,300+ Indian parents have stayed 6+ months.
      </p>
      <p className="mt-2 text-sm font-semibold text-muted-foreground">
        Cancel anytime — but you'd miss this Friday's Good News drop, Tuesday's Trend Radar, and
        the next Parent Circle call.
      </p>
    </div>
  );
}
