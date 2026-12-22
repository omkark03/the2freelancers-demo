export function Stars() {
  return (
    <svg viewBox="0 0 92 16" className="h-4 w-[92px] text-accent" role="img" aria-label="5 out of 5">
      {[0, 1, 2, 3, 4].map((s) => <path key={s} transform={`translate(${s * 19})`} fill="currentColor" d="m8 .8 2.2 4.7 5 .7-3.6 3.6.9 5.2L8 12.5 3.5 15l.9-5.2L.8 6.2l5-.7z" />)}
    </svg>
  );
}
