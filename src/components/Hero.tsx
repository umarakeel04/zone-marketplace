import { useEffect, useState } from "react";
import { BadgeCheck, Search } from "lucide-react";
import Globe from "./Globe";
import { popularCategories, searchHints } from "../data/categories";

type Props = {
  query: string;
  setQuery: (query: string) => void;
  onSearch: (query: string) => void;
};
export default function Hero({ query, setQuery, onSearch }: Props) {
  const [placeholder, setPlaceholder] = useState("Search products or services");
  const [focused, setFocused] = useState(false);
  useEffect(() => {
    if (
      focused ||
      query ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let i = 0;
    const interval = window.setInterval(
      () => setPlaceholder(searchHints[i++ % searchHints.length]),
      3000,
    );
    return () => window.clearInterval(interval);
  }, [focused, query]);
  return (
    <>
      <section className="hero row" id="market">
        <div className="copy">
          <small>
            <BadgeCheck /> SEARCH • CONNECT • FOREVER
          </small>
          <h1>
            ZONE<span>Marketplace</span>
          </h1>
          <p>
            The place where every need gets fulfilled by everyone — directly,
            securely, and without middlemen.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearch(query);
            }}
          >
            <Search aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              aria-label="Search marketplace"
              placeholder={placeholder}
            />
            <button type="submit">Search →</button>
          </form>
          <div className="popular">
            Popular:{" "}
            {popularCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => onSearch(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <Globe onSearch={onSearch} />
      </section>
      <div className="trust">
        <b>
          <i>✓</i> No Brokers
        </b>
        <b>
          <i>✓</i> No Resellers
        </b>
        <b>
          <i>✓</i> Only Legit Business
        </b>
      </div>
      <div className="jump">
        <a href="#0">About Market Place</a>
        <a href="#1">About Vendors</a>
        <a href="#2">About Customer</a>
        <a href="#3">ZONE Coins</a>
      </div>
    </>
  );
}
