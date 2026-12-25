/** Numbered timeline. `shown` skips the scroll reveal, for steps inside a dialog. */
export function Steps({ items, shown }: { items: [title: string, text: string][]; shown?: boolean }) {
  return (
    <ol className="steps-list" data-steps="">
      <span className="rail" aria-hidden="true" />
      {items.map(([title, text]) => (
        <li className={shown ? "in" : undefined} data-reveal="" key={title}>
          <h3>{title}</h3>
          <p>{text.charAt(0).toUpperCase() + text.slice(1)}</p>
        </li>
      ))}
    </ol>
  );
}
