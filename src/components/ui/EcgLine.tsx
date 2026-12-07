/** Animated heartbeat / ECG trace (pure CSS animation – see .ecg-trace in globals.css). */
export function EcgLine({ className, color = "currentColor" }: { className?: string; color?: string }) {
  const d = "M0 30 H40 L52 30 L60 10 L70 50 L80 4 L90 30 H140 L152 30 L160 14 L170 46 L180 8 L190 30 H240 L252 30 L260 12 L270 48 L280 6 L290 30 H320";
  return (
    <svg viewBox="0 0 320 60" className={className} fill="none" aria-hidden>
      <path d={d} stroke={color} strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} pathLength={1} className="ecg-trace" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
