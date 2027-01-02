import SketchWord from "./SketchWord";
import {
  BadgeCheck,
  Search,
  Phone,
  ChartNoAxesCombined,
  ShieldCheck,
  Users,
  Eye,
  Settings,
  Store,
  MessagesSquare,
  ListFilter,
  Handshake,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { StoryData } from "../data/stories";

const icons: Record<string, LucideIcon> = {
  "badge-check": BadgeCheck,
  search: Search,
  phone: Phone,
  "chart-no-axes-combined": ChartNoAxesCombined,
  "shield-check": ShieldCheck,
  users: Users,
  eye: Eye,
  settings: Settings,
  store: Store,
  "messages-square": MessagesSquare,
  "list-filter": ListFilter,
  handshake: Handshake,
};

const photos = ["textile", "prints", "flowers"];

export default function StorySection({ story }: { story: StoryData }) {
  return (
    <section id="about-story" className="story" data-story={story.index}>
      <div className="intro">
        <small>{story.tag}</small>
        <h2>About <SketchWord mark="about">{story.title.replace(/^About /, "")}</SketchWord></h2>
        <p>{story.description}</p>
        <img className="story-photo" src={`/editorial/${photos[story.index]}.webp`} alt="" loading="lazy" />
      </div>
      <div className="features">
        {story.features.map(feature => {
          const Icon = icons[feature.icon] ?? BadgeCheck;
          return (
            <div className="feature" key={feature.title}>
              <Icon aria-hidden="true" />
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
