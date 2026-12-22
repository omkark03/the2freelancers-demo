const looks = {
  Priya: { bg: "#f3d9c9", skin: "#b97a56", hair: "#2a1a16", top: "#a8182d", long: true },
  Arjun: { bg: "#cfe0ea", skin: "#a56a45", hair: "#1c1614", top: "#12294a", long: false },
  Neha: { bg: "#dfe3d6", skin: "#c68a64", hair: "#3a221a", top: "#0f5a87", long: true },
};

/** Small drawn portrait for the example leads. */
export function Avatar({ name }: { name: string }) {
  const l = looks[name as keyof typeof looks];
  return (
    <svg className="avatar" viewBox="0 0 44 44" aria-hidden>
      <rect width="44" height="44" fill={l.bg} />
      {l.long && <path d="M11.5 33V19.5C11.5 12.5 16 8 22 8s10.5 4.5 10.5 11.5V33Z" fill={l.hair} />}
      <path d="M6 46c0-9 7-13.5 16-13.5S38 37 38 46Z" fill={l.top} />
      <path d="M18 27h8v6.5c0 2-1.8 3.5-4 3.5s-4-1.5-4-3.5Z" fill={l.skin} />
      <ellipse cx="22" cy="21.5" rx="7.3" ry="8.7" fill={l.skin} />
      {l.long
        ? <path d="M14.5 22c0-6 3-8.5 9-9 4 .5 6 3.5 6 9l1.5-4c0-6-4-9-9-9s-9 3-9 9Z" fill={l.hair} />
        : <path d="M14 20.5C13 13 16.5 9.5 22.5 9.5S31 13 30 20.5l-1.3-4.2c-3.7.3-8.7.2-11.7-1.3Z" fill={l.hair} />}
    </svg>
  );
}
