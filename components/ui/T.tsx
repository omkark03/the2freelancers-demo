import { Fragment } from "react";

/** Renders {{words}} in brand blue and [[words]] in crimson, the colour of a client won. */
export function T({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\{\{.*?\}\}|\[\[.*?\]\])/g).map((p, i) =>
        /^(\{\{|\[\[)/.test(p)
          ? <span key={i} className={p[0] === "[" ? "text-win" : "text-key"}>{p.slice(2, -2)}</span>
          : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  );
}
