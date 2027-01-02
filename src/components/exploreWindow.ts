import { flushSync } from "react-dom";

// Pair the selected product and title with the first matching card and heading.
export function exploreWindow(selectCategory: () => void) {
  function showResults() {
    flushSync(selectCategory);
    document.getElementById("listings")?.scrollIntoView({ block: "start", behavior: "instant" });
    document.querySelector<HTMLElement>("#listings h2")?.focus({ preventScroll: true });
  }

  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    showResults();
    return;
  }

  const root = document.documentElement;
  root.dataset.explore = "window";
  const transition = document.startViewTransition(() => {
    showResults();
    root.dataset.explore = "results";
  });
  void transition.finished.finally(() => { delete root.dataset.explore; });
}
