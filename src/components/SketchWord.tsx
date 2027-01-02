export default function SketchWord({ children }: { children: string }) {
  return (
    <span className="swash sketch-favourites">
      {children}
      <svg className="pen-line" viewBox="0 0 630 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M7 26 C121 7 357 -3 550 5 Q616 9 595 13 Q467 21 385 36 Q513 22 624 34" />
      </svg>
    </span>
  );
}
