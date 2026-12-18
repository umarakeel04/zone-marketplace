import { useEffect, useRef } from "react";
import { X, ArrowUpRight } from "lucide-react";
import {
  categories,
  categoryNames,
  searchCategories,
} from "../data/categories";

type Props = {
  open: boolean;
  query: string;
  onSearch: (query: string) => void;
  onClose: () => void;
};
export default function SearchDialog({
  open,
  query,
  onSearch,
  onClose,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    else if (!open && el.open) el.close();
  }, [open]);
  const results = searchCategories(query);
  return (
    <dialog
      ref={ref}
      aria-labelledby="search-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="row">
        <small>Marketplace preview</small>
        <button type="button" aria-label="Close" onClick={onClose}>
          <X />
        </button>
      </div>
      <h2 id="search-title">Explore categories</h2>
      <div id="choices">
        {categoryNames.map((name) => (
          <button key={name} type="button" onClick={() => onSearch(name)}>
            {name}
          </button>
        ))}
      </div>
      <p>Sample offerings only. Live listings are unavailable here.</p>
      <div id="results" aria-live="polite">
        {results.length
          ? results.map((name) => (
              <p key={name}>
                <strong>{name}</strong>
                <br />
                {categories[name]}
              </p>
            ))
          : "No sample matches. Try a category above."}
      </div>
      <a className="cta" href="https://idzone.in/contact">
        Contact IDZONE <ArrowUpRight />
      </a>
    </dialog>
  );
}
