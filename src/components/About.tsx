import { useEffect, useState } from "react";
import { stories } from "../data/stories";
import type { Sector } from "../data/sectors";
import StorySection from "./StorySection";

export default function About({ palette }: { palette: Sector }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    function followLink() {
      if (/^#[012]$/.test(location.hash)) setActive(Number(location.hash.slice(1)));
    }
    followLink();
    window.addEventListener("hashchange", followLink);
    return () => window.removeEventListener("hashchange", followLink);
  }, []);
  return (
    <div id="about-marketplace" className="marketplace-vision">
      <div className="about-topics" role="group" aria-label="About ZONE">
        {stories.map(({index,title}) => (
          <a key={index} id={String(index)} href={`#${index}`} aria-current={index === active ? "true" : undefined}
            onClick={() => setActive(index)}>{title.replace("About ", "")}</a>
        ))}
      </div>
      <StorySection key={active} story={stories[active]} palette={palette} />
    </div>
  );
}
