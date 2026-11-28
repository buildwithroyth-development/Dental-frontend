/** Numbered timeline. `shown` skips the scroll reveal, for steps inside a dialog. */
export function Steps({ items, shown }: { items: [title: string, text: string][]; shown?: boolean }) {
  return (
    <ol className="steps-list" data-steps="">
      <span className="rail" aria-hidden="true" />
      {items.map(([title, text]) => (
        <li className={shown ? "in" : undefined} data-reveal="" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}
