import { Fragment } from "react";
import { Pen } from "@/components/ui/Pen";

/** Renders {{words}} underlined and [[words]] circled, both in crimson pen. Use it rarely. */
export function T({ children }: { children: string }) {
  return (
    <>
      {children.split(/(\{\{.*?\}\}|\[\[.*?\]\])/g).map((p, i) =>
        /^(\{\{|\[\[)/.test(p)
          ? <Pen key={i} mark={p[0] === "[" ? "circle" : "under"}>{p.slice(2, -2)}</Pen>
          : <Fragment key={i}>{p}</Fragment>,
      )}
    </>
  );
}
