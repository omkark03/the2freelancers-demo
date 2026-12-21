import { Fragment } from "react";

/** Renders text with {{accent words}} in the accent gradient. */
export function T({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\{\{.*?\}\})/g).map((p, i) =>
        p.startsWith("{{") ? <span key={i} className="text-grad">{p.slice(2, -2)}</span> : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  );
}
