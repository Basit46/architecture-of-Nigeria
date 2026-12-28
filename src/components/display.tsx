import { Children, cloneElement, isValidElement, type ReactNode } from "react";
import styles from "./display.module.css";

interface DisplayProps {
  as?: "h1" | "h2" | "h3" | "p" | "span";
  size?: "large" | "medium";
  className?: string;
  children: ReactNode;
}

const splitWords = (text: string): ReactNode[] =>
  text
    .split(/(\s+)/)
    .flatMap((part) => (part.trim() ? part.split(/(?<=-)/) : [part]))
    .map((word, index) =>
      word.trim() ? (
        <span key={index} data-word className={styles.word}>
          <span className={styles.wordInner}>{word}</span>
        </span>
      ) : (
        word
      ),
    );

const splitChildren = (children: ReactNode): ReactNode =>
  Children.map(children, (child): ReactNode => {
    if (typeof child === "string") return splitWords(child);
    if (isValidElement<{ children?: ReactNode }>(child) && child.props.children)
      return cloneElement(child, undefined, splitChildren(child.props.children));
    return child;
  });

export function Display({ as: Tag = "h2", size, className, children }: DisplayProps) {
  const classes = [styles.display, size && styles[size], className].filter(Boolean).join(" ");
  return (
    <Tag data-split className={classes}>
      {splitChildren(children)}
    </Tag>
  );
}
