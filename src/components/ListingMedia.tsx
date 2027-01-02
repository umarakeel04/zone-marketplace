import { businessPath } from "../utils/navigation";
import { depthRef } from "./pageMotion";
import { BadgeCheck, ChevronDown, MapPin, Package, Shield, Sparkles, Truck } from "lucide-react";
import { useState, type CSSProperties, type ReactNode } from "react";
import {
  availabilityLabels,
  directoryCategories,
  getBusinessDisplayName,
  getVendorInitials,
  isVerifiedListing,
  type DirectoryCategory,
  type Listing,
} from "../data/marketplace";
import { listingPhoto, objectImage } from "../data/artwork";
import CategoryIcon from "./CategoryIcon";

import groceriesThumb from "../assets/thumbnails/groceries.jpg";
import salonsThumb from "../assets/thumbnails/salons.jpg";
import healthcareThumb from "../assets/thumbnails/healthcare.jpg";
import automobilesThumb from "../assets/thumbnails/automobiles.jpg";
import constructionThumb from "../assets/thumbnails/construction.jpg";
import businessServicesThumb from "../assets/thumbnails/business-services.jpg";

/**
 * Bundled category studio thumbnails used when a listing does not provide its
 * own `thumbnailUrl`. Categories without a photo fall back cleanly to the
 * consistent studio illustration rendered by `ListingThumbnailFallback`.
 */
export const categoryThumbnails: Partial<Record<DirectoryCategory, string>> = {
  Groceries: groceriesThumb.src,
  Salons: salonsThumb.src,
  Healthcare: healthcareThumb.src,
  Automobiles: automobilesThumb.src,
  Construction: constructionThumb.src,
  "Business Services": businessServicesThumb.src,
};

function getCategoryMeta(category: DirectoryCategory) {
  return directoryCategories.find((item) => item.name === category)!;
}

export function BranchCity({ listing, branches, onBranch }: {
  listing: Listing;
  branches: Listing[];
  onBranch: (id: string) => void;
}) {
  if (branches.length <= 1) return <span>{listing.city}</span>;
  return (
    <label className="branch-picker">
      <span aria-hidden="true">{listing.city}</span>
      <ChevronDown size={15} aria-hidden="true" />
      <select
        aria-label={`Change city for ${getBusinessDisplayName(listing)}`}
        value={listing.id}
        onChange={(event) => onBranch(event.target.value)}
      >
        {branches.map(branch => <option key={branch.id} value={branch.id}>{branch.city}</option>)}
      </select>
    </label>
  );
}

export function VendorLogo({
  listing,
  size = "md",
  className = "",
}: {
  listing: Listing;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const meta = getCategoryMeta(listing.category);
  const initials = getVendorInitials(listing.name);
  const logoSrc = listing.logoUrl?.trim() || "";
  const showImage = Boolean(logoSrc) && failedUrl !== logoSrc;

  return (
    <span
      className={`vendor-logo vendor-logo-${size} ${className}`}
      style={{ "--vendor-accent": meta.color } as CSSProperties}
      aria-hidden="true"
    >
      {showImage ? (
        <img
          src={logoSrc}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailedUrl(logoSrc)}
        />
      ) : (
        <span className="vendor-logo-initials">{initials}</span>
      )}
    </span>
  );
}

export function ListingThumbnailFallback({
  category,
  compact = false,
  eyebrow,
  title,
}: {
  category: DirectoryCategory;
  compact?: boolean;
  eyebrow?: string;
  title?: string;
}) {
  const meta = getCategoryMeta(category);
  return (
    <div
      className={`listing-media-fallback ${compact ? "is-compact" : ""}`}
      role="img"
      aria-label={`${title ?? category} illustration`}
      style={{ "--category-color": meta.color } as CSSProperties}
    >
      <div className="fallback-orb fallback-orb-a" aria-hidden="true" />
      <div className="fallback-orb fallback-orb-b" aria-hidden="true" />
      <div className="fallback-grid" aria-hidden="true" />
      <div className="fallback-medallion">
        <CategoryIcon category={category} className="fallback-icon" />
        <span className="fallback-label">{eyebrow ?? category}</span>
        {title && !compact && <strong className="fallback-title">{title}</strong>}
      </div>
    </div>
  );
}

export function ListingThumbnail({
  listing,
  className = "",
  eager = false,
  children,
}: {
  listing: Listing;
  className?: string;
  eager?: boolean;
  children?: ReactNode;
}) {
  const [failedSrcs, setFailedSrcs] = useState<string[]>([]);
  const meta = getCategoryMeta(listing.category);
  const displayName = getBusinessDisplayName(listing);

  const primarySrc = listing.thumbnailUrl?.trim() || listingPhoto(listing);
  const categorySrc = categoryThumbnails[listing.category] || "";
  const resolvedSrc = [primarySrc, categorySrc].find((src) => src && !failedSrcs.includes(src));

  return (
    <div
      ref={depthRef} className={`listing-media ${resolvedSrc ? "has-photo" : "has-fallback"} ${className}`}
      style={{ "--category-color": meta.color } as CSSProperties}
    >
      {resolvedSrc ? (
        <img
          src={resolvedSrc}
          alt={`${displayName} — ${listing.category}`}
          loading={eager ? "eager" : "lazy"}
          decoding={eager ? "sync" : "async"}
          className="listing-media-img"
          onError={() =>
            setFailedSrcs((current) =>
              current.includes(resolvedSrc) ? current : [...current, resolvedSrc],
            )
          }
        />
      ) : (
        <ListingThumbnailFallback category={listing.category} />
      )}
      {resolvedSrc && <div className="listing-media-scrim" aria-hidden="true" />}
      {children}
    </div>
  );
}

export type GallerySlide = {
  id: string;
  kind: "photo" | "fallback" | "showcase";
  label: string;
  src?: string;
  title?: string;
  subtitle?: string;
  tags?: string[];
  accent?: string;
  icon?: "package" | "sparkles" | "truck" | "shield";
};

export function getListingGallerySlides(listing: Listing): GallerySlide[] {
  const meta = getCategoryMeta(listing.category);
  const displayName = getBusinessDisplayName(listing);
  const photoSrc =
    listing.thumbnailUrl?.trim() || listingPhoto(listing) || categoryThumbnails[listing.category] || "";

  const firstSlide: GallerySlide = photoSrc
    ? {
        id: `${listing.id}-main`,
        kind: "photo",
        src: photoSrc,
        label: "Overview",
        title: displayName,
      }
    : {
        id: `${listing.id}-main`,
        kind: "fallback",
        label: "Overview",
        title: displayName,
        subtitle: listing.offer,
        accent: meta.color,
      };

  const slides: GallerySlide[] = [
    firstSlide,
    {
      id: `${listing.id}-products`,
      kind: "showcase",
      label: "Catalogue",
      title: listing.products.slice(0, 2).join(" & "),
      subtitle: listing.offer,
      tags: listing.products.slice(0, 4),
      accent: meta.color,
      icon: "package",
    },
    {
      id: `${listing.id}-fulfillment`,
      kind: "showcase",
      label: "Order terms",
      title: listing.moq ? `Minimum order ${listing.moq}` : "Flexible order quantities",
      subtitle: `${availabilityLabels[listing.availability]} · ${listing.deliveryAvailable ? "Delivery available" : "Pickup / in-person service"}`,
      tags: [listing.type, listing.response, listing.price],
      accent: meta.color,
      icon: listing.deliveryAvailable ? "truck" : "sparkles",
    },
    {
      id: `${listing.id}-area`,
      kind: "showcase",
      label: "Service area",
      title: `${listing.locality}, ${listing.city}`,
      subtitle: `${listing.serviceArea} · Fictional demo listing (${listing.state})`,
      tags: [`~${listing.distanceKm} km from centre (sample)`, listing.category],
      accent: meta.color,
      icon: "shield",
    },
  ];
  return slides;
}

export function GallerySlideView({
  slide,
  listing,
  compact = false,
}: {
  slide: GallerySlide;
  listing: Listing;
  compact?: boolean;
}) {
  const meta = getCategoryMeta(listing.category);
  const [broken, setBroken] = useState(false);

  if (slide.kind === "photo" && slide.src && !broken) {
    return (
      <img
        src={slide.src}
        alt={`${getBusinessDisplayName(listing)} — ${slide.label}`}
        className="gallery-slide-img"
        loading={compact ? "lazy" : "eager"}
        decoding="async"
        onError={() => setBroken(true)}
      />
    );
  }
  if (slide.kind === "fallback" || broken) {
    return (
      <ListingThumbnailFallback
        category={listing.category}
        compact={compact}
        eyebrow={slide.label}
        title={compact ? undefined : slide.title}
      />
    );
  }
  const object = slide.icon === "package" ? meta.icon : slide.icon === "shield" ? "mail" : "bag";
  const Icon =
    slide.icon === "truck"
      ? Truck
      : slide.icon === "sparkles"
        ? Sparkles
        : slide.icon === "shield"
          ? Shield
          : Package;

  return (
    <div
      className={`gallery-showcase ${compact ? "is-compact" : ""}`}
      style={{ "--category-color": slide.accent ?? meta.color } as CSSProperties}
    >
      <img className="gallery-object" src={objectImage(object)} alt="" />
      {!compact && (
        <div className="gallery-showcase-inner">
          <span className="gallery-showcase-badge">
            <Icon size={18} aria-hidden="true" />
            <span>{slide.label}</span>
          </span>
          <h3>{slide.title}</h3>
          {slide.subtitle && <p>{slide.subtitle}</p>}
          {slide.tags && slide.tags.length > 0 && (
            <div className="gallery-showcase-tags">
              {slide.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function VerifiedBadge() {
  return (
    <span className="verified-badge" title="Verified business" aria-label="Verified business">
      <BadgeCheck size={16} aria-hidden="true" />
    </span>
  );
}

export function ListingMetaLabels({
  listing,
  includeState = false,
}: {
  listing: Listing;
  includeState?: boolean;
}) {
  const meta = getCategoryMeta(listing.category);
  const locationText = includeState
    ? `${listing.locality}, ${listing.city}, ${listing.state}`
    : `${listing.locality}, ${listing.city}`;
  return (
    <div className="listing-meta-labels">
      <span
        className="meta-chip meta-chip-category"
        style={{ "--category-color": meta.color } as CSSProperties}
      >
        <span className="meta-chip-dot" aria-hidden="true" />
        {listing.category}
      </span>
      <span className="meta-chip meta-chip-location">
        <MapPin size={12} aria-hidden="true" />
        <span>{locationText}</span>
      </span>
    </div>
  );
}

export function ListingHeading({ listing, onClick }: { listing: Listing; onClick?: () => void }) {
  const name = getBusinessDisplayName(listing);
  const verified = isVerifiedListing(listing);
  if (onClick) {
    return (
      <div className="listing-name-row">
        <a className="listing-name" href={businessPath(listing)} onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          onClick();
        }}>
          {name}
        </a>
        {verified && <VerifiedBadge />}
      </div>
    );
  }
  return (
    <div className="listing-name-row">
      <h2>{name}</h2>
      {verified && <VerifiedBadge />}
    </div>
  );
}
