export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const hasFinePointer = () => matchMedia("(hover: hover) and (pointer: fine)").matches;

export const all = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(selector));

/** Collects everything an effect has to undo when the page is left. */
export function createCleanup() {
  const tasks: (() => void)[] = [];
  return {
    add: (task: () => void) => void tasks.push(task),
    listen<E extends Event>(target: EventTarget, type: string, handler: (event: E) => void, options?: AddEventListenerOptions) {
      target.addEventListener(type, handler as EventListener, options);
      tasks.push(() => target.removeEventListener(type, handler as EventListener, options));
    },
    run: () => tasks.splice(0).reverse().forEach((task) => task()),
  };
}

export type Cleanup = ReturnType<typeof createCleanup>;
