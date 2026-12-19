import { useEffect, useState } from "react";
import { BadgeCheck, MapPin, ChevronDown, Search, ArrowRight } from "lucide-react";
import Globe from "./Globe";
import { popularCategories } from "../data/categories";
import { cities, MAX_QUERY_LENGTH, type DirectoryCategory } from "../data/marketplace";

const searchHints = ["Laptops and accessories", "Fresh groceries", "Gifts and flowers", "Industrial pumps", "Home services"];

type Props = {
  query: string;
  setQuery: (query: string) => void;
  city: string;
  setCity: (value: string) => void;
  onSearch: () => void;
  onCategory: (category: DirectoryCategory) => void;
};
export default function Hero({ query, setQuery, city, setCity, onSearch, onCategory }: Props) {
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
          <label className="hero-location">
            <MapPin size={18} aria-hidden="true" />
            <span>Search in</span>
            <select aria-label="Search city" value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="">All India</option>
              {cities.map((c) => <option key={c.name}>{c.name}</option>)}
            </select>
            <ChevronDown size={15} aria-hidden="true" />
          </label>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearch();
            }}
          >
            <Search aria-hidden="true" />
            <input
              type="search"
              maxLength={MAX_QUERY_LENGTH}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              aria-label="Search marketplace"
              placeholder={placeholder}
            />
            <button type="submit">Search</button>
          </form>
          <div className="popular">
            Popular:{" "}
            {popularCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => onCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <a className="hero-requirement-link" href="#requirements">Have a specific requirement? Find matching businesses <ArrowRight size={15}/></a>
        </div>
        <Globe onSearch={onCategory} />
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
    </>
  );
}
