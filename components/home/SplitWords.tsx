import { cloneElement, isValidElement, type CSSProperties, type ReactNode } from "react";

/** Wraps each word of a heading so the words can rise one after another. */
export function SplitWords({ children }: { children: ReactNode }) {
  let index = 0;

  const walk = (node: ReactNode, key: string): ReactNode => {
    if (typeof node === "string") {
      return node.split(/(\s+)/).map((part, i) => {
        if (!part || /^\s+$/.test(part)) return part;
        return (
          <span className="w" key={`${key}-${i}`}>
            <span style={{ "--i": index++ } as CSSProperties}>{part}</span>
          </span>
        );
      });
    }
    if (Array.isArray(node)) return node.map((child, i) => walk(child, `${key}-${i}`));
    if (isValidElement<{ children?: ReactNode }>(node)) {
      return cloneElement(node, { key }, walk(node.props.children, key));
    }
    return node;
  };

  return <>{walk(children, "w")}</>;
}
