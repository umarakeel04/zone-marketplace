import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StorySection from "./components/StorySection";
import ZoneCoins from "./components/ZoneCoins";
import SearchDialog from "./components/SearchDialog";
import Footer from "./components/Footer";
import { stories } from "./data/stories";

export default function App() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  function search(value: string) {
    setQuery(value);
    setSubmittedQuery(value);
    setSearchOpen(true);
  }
  return (
    <>
      <Navbar />
      <main>
        <Hero query={query} setQuery={setQuery} onSearch={search} />
        {stories.map((story) => (
          <StorySection key={story.index} story={story} />
        ))}
        <ZoneCoins />
      </main>
      <Footer />
      <SearchDialog
        open={searchOpen}
        query={submittedQuery}
        onSearch={search}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}
