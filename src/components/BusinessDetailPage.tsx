import EnquiryHistory, { type HistoryProps } from "./EnquiryHistory";
import { depthRef } from "./pageMotion";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  MapPin,
  MessageSquare,
  Package,
  Share2,
  Star,
  Store,
  Truck,
} from "lucide-react";
import {
  availabilityLabels,
  formatBusinessHours,
  getBusinessDisplayName,
  getRelatedListings,
  isOpenNow,
  isVerifiedListing,
  parsePriceParts,
  type Listing,
  type Requirement,
} from "../data/marketplace";
import {
  MAX_QUANTITY_LENGTH,
  MAX_REQUIREMENT_LENGTH,
  indiaDate,
  saveDemoEnquiry,
  validateEnquiry,
} from "../utils/storage";
import {
  GallerySlideView,
  getListingGallerySlides,
  ListingMetaLabels,
  ListingThumbnail,
  VendorLogo,
  VerifiedBadge,
} from "./ListingMedia";

type Props = {
  now: Date;
  onHistory: () => void;
  historyProps: HistoryProps | null;
  listing: Listing;
  saved: boolean;
  initialFocusEnquiry?: boolean;
  initialRequirement?: Requirement;
  onBack: () => void;
  onSave: () => void;
  onSelectCategory: (category: Listing["category"]) => void;
  onOpenRelated: (listing: Listing) => void;
};

function newReference() {
  return `DEMO-${globalThis.crypto?.randomUUID?.().toUpperCase() ?? Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2, 10).toUpperCase()}`;
}

export default function BusinessDetailPage({
  now, onHistory, historyProps,
  listing,
  saved,
  initialFocusEnquiry = false,
  initialRequirement,
  onBack,
  onSave,
  onSelectCategory,
  onOpenRelated,
}: Props) {
  const displayName = getBusinessDisplayName(listing);
  const verified = isVerifiedListing(listing);
  const slides = useMemo(() => getListingGallerySlides(listing), [listing]);
  const related = useMemo(() => getRelatedListings(listing, 4), [listing]);
  const { value: priceMain, unit: priceUnit } = parsePriceParts(listing.price);

  const [slideIndex, setSlideIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const today = indiaDate(now);

  const [message, setMessage] = useState(initialRequirement?.product ?? "");
  const [quantity, setQuantity] = useState(initialRequirement?.quantity ?? "");
  const [preferredDate, setPreferredDate] = useState(initialRequirement?.preferredDate ?? "");
  const [confirmation, setConfirmation] = useState("");
  const [storageError, setStorageError] = useState<"invalid" | "corrupt" | "unavailable" | null>(null);
  const [submissionId, setSubmissionId] = useState(newReference);
  const submittedRef = useRef(false);
  const enquirySectionRef = useRef<HTMLElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (initialFocusEnquiry && enquirySectionRef.current) {
      enquirySectionRef.current.scrollIntoView({
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
      window.setTimeout(() => messageRef.current?.focus({ preventScroll: true }), 120);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [listing.id, initialFocusEnquiry]);

  const openNow = isOpenNow(listing, now);

  function resetSubmission(message: string) {
    setMessage(message);
    setConfirmation("");
    submittedRef.current = false;
    setSubmissionId(newReference());
  }

  function jumpToEnquiry(prefill?: string) {
    if (prefill) resetSubmission(prefill);
    enquirySectionRef.current?.scrollIntoView({
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
    window.setTimeout(() => messageRef.current?.focus({ preventScroll: true }), 150);
  }

  async function handleShare() {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopyError(true);
      window.setTimeout(() => setCopyError(false), 2800);
    }
  }

  function handleSubmitEnquiry(event: React.FormEvent) {
    event.preventDefault();
    if (submittedRef.current) return;
    if (!validateEnquiry(message, quantity)) {
      setStorageError("invalid");
      return;
    }
    submittedRef.current = true;
    setStorageError(null);
    try {
      const result = saveDemoEnquiry(
        window.localStorage,
        listing.id,
        message,
        quantity,
        submissionId,
        new Date().toISOString(),
        preferredDate || undefined,
      );
      if (result.ok) setConfirmation(result.record.id);
      else {
        setStorageError(result.error);
        submittedRef.current = false;
      }
    } catch {
      setStorageError("unavailable");
      submittedRef.current = false;
    }
  }

  return (
    <div className="detail-page">
      {historyProps && <EnquiryHistory {...historyProps} onDelete={id => {
        if (id !== confirmation) return;
        resetSubmission("");
        setQuantity("");
        setPreferredDate("");
      }} />}
      <div className="demo-notice" role="note">
        <strong><Info size={20} aria-hidden="true" /> Fictional business</strong>
        <span>Products, prices, hours and reviews are examples. Enquiries stay on this device.</span>
      </div>

      <div className="detail-container">
        <div className="detail-topbar">
          <button type="button" className="detail-back-btn" onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to marketplace
          </button>
          <nav className="detail-breadcrumb" aria-label="Breadcrumb">
            <button type="button" onClick={onBack}>Marketplace</button>
            <span aria-hidden="true">›</span>
            <button type="button" onClick={() => onSelectCategory(listing.category)}>{listing.category}</button>
            <span aria-hidden="true">›</span>
            <span aria-current="page">{displayName}</span>
          </nav>
          <button type="button" className="detail-share-btn" onClick={handleShare}>
            {copied ? <Check size={15} aria-hidden="true" /> : <Share2 size={15} aria-hidden="true" />}
            <span>{copied ? "Link copied" : copyError ? "Copy URL from bar" : "Share"}</span>
          </button>
        </div>

        {/* Foursource-inspired Vendor Identity Header */}
        <header className="detail-vendor-header">
          <div className="detail-vendor-left">
            <VendorLogo listing={listing} size="xl" />
            <div className="detail-vendor-info">
              <div className="detail-title-row">
                <h1>{displayName}</h1>
                {verified && <VerifiedBadge />}
              </div>
              <p className="detail-subtitle">
                <MapPin size={14} aria-hidden="true" /> {listing.locality}, {listing.city}, {listing.state}
                <span className="detail-dot-sep" aria-hidden="true">·</span>
                <span>~{listing.distanceKm} km from centre (sample)</span>
              </p>
              <ListingMetaLabels listing={listing} />
            </div>
          </div>
          <div className="detail-vendor-actions">
            <button
              type="button"
              className={`save-button detail-save-btn ${saved ? "is-saved" : ""}`}
              onClick={onSave}
              aria-pressed={saved}
            >
              <Bookmark size={17} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
              <span>{saved ? "Saved" : "Save"}</span>
            </button>
            <button type="button" className="primary-button detail-enquire-top" onClick={() => jumpToEnquiry()}>
              <MessageSquare size={16} aria-hidden="true" /> Request price
            </button>
          </div>
        </header>

        {/* Foursource-inspired Gallery + Quick Specs Panel */}
        <section className="detail-hero-grid" aria-label="Gallery and business specifications">
          <div className="detail-gallery">
            <div className="detail-thumb-rail" role="tablist" aria-label="Gallery thumbnails">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={slideIndex === idx}
                  aria-label={`View slide ${idx + 1}: ${slide.label}`}
                  className={`detail-thumb-btn ${slideIndex === idx ? "is-active" : ""}`}
                  onClick={() => setSlideIndex(idx)}
                >
                  <GallerySlideView slide={slide} listing={listing} compact />
                </button>
              ))}
            </div>

            <div ref={depthRef} className="detail-stage">
              <GallerySlideView key={slides[slideIndex].id} slide={slides[slideIndex]} listing={listing} />
              <button
                type="button"
                className="gallery-arrow gallery-arrow-prev"
                aria-label="Previous image"
                onClick={() => setSlideIndex((i) => (i - 1 + slides.length) % slides.length)}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                className="gallery-arrow gallery-arrow-next"
                aria-label="Next image"
                onClick={() => setSlideIndex((i) => (i + 1) % slides.length)}
              >
                <ChevronRight size={20} />
              </button>
              <span className="gallery-counter" aria-live="polite">
                {slideIndex + 1} / {slides.length}
              </span>
            </div>
          </div>

          <aside className="detail-spec-card">
            <div className="detail-spec-head">
              <span className="spec-eyebrow">Business &amp; pricing summary</span>
              <span className={`opening-status ${openNow ? "is-open" : "is-closed"}`}>
                <Clock size={12} aria-hidden="true" />
                {openNow ? "Open now" : "Closed now"}
              </span>
            </div>

            <div className="detail-price-callout">
              <span className="spec-muted">Indicative price</span>
              <div className="detail-price-value">
                <strong>{priceUnit ? `From ${priceMain}` : priceMain}</strong>
                {priceUnit && <span>/ {priceUnit}</span>}
              </div>
              {listing.moq ? (
                <span className="moq-pill">MOQ {listing.moq}</span>
              ) : (
                <span className="moq-pill is-flex">Flexible order quantity</span>
              )}
            </div>

            <dl className="detail-spec-list">
              <div>
                <dt>Listing ID</dt>
                <dd>{listing.id.toUpperCase()}</dd>
              </div>
              <div>
                <dt>Business type</dt>
                <dd>{listing.type}</dd>
              </div>
              <div>
                <dt>Category</dt>
                <dd>{listing.category}</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>
                  <span className={`availability-pill is-${listing.availability}`}>
                    {availabilityLabels[listing.availability]}
                  </span>
                </dd>
              </div>
              <div>
                <dt>Delivery</dt>
                <dd>{listing.deliveryAvailable ? "Available (sample)" : "In-person / pickup"}</dd>
              </div>
              <div>
                <dt>Typical response</dt>
                <dd>{listing.response}</dd>
              </div>
              <div>
                <dt>Sample rating</dt>
                <dd className="spec-rating">
                  <Star size={13} fill="currentColor" aria-hidden="true" />
                  {listing.rating.toFixed(1)} ({listing.reviews} demo reviews)
                </dd>
              </div>
            </dl>

            <button type="button" className="primary-button detail-spec-cta" onClick={() => jumpToEnquiry()}>
              <MessageSquare size={17} aria-hidden="true" /> Request price / Enquire
            </button>
            <p className="spec-note">Demo listing — no real verification badge is shown and no message leaves this device.</p>
          </aside>
        </section>

        {/* Jump links */}
        <nav className="detail-section-tabs" aria-label="Business details sections">
          <a href="#business-overview">Overview</a>
          <a href="#business-products">Products</a>
          <a href="#business-location">Location &amp; Hours</a>
          <a href="#business-reviews">Reviews</a>
          <a href="#business-enquiry">Enquiry</a>
        </nav>

        <div className="detail-content-grid">
          <div className="detail-main-column">
            {/* Overview */}
            <section id="business-overview" className="detail-card">
              <h2>Business overview</h2>
              <p className="detail-lead">{listing.offer}</p>
              <p>{listing.description}</p>
              <div className="detail-highlight-row">
                <div>
                  <Store size={18} aria-hidden="true" />
                  <span>{listing.type}</span>
                </div>
                <div>
                  <Package size={18} aria-hidden="true" />
                  <span>{listing.moq ? `MOQ ${listing.moq}` : "Flexible qty"}</span>
                </div>
                <div>
                  <Truck size={18} aria-hidden="true" />
                  <span>{listing.deliveryAvailable ? "Delivery offered" : "On-site / pickup"}</span>
                </div>
              </div>
            </section>

            {/* Products */}
            <section id="business-products" className="detail-card">
              <div className="detail-card-head">
                <h2>Products &amp; services</h2>
                <span>{listing.productDetails.length} demo items</span>
              </div>
              <div className="detail-products-grid">
                {listing.productDetails.map((item) => (
                  <div className="detail-product-item" key={item.name}>
                    <div className="detail-product-top">
                      <h3>{item.name}</h3>
                      {item.price && <span className="detail-product-price">{item.price}</span>}
                    </div>
                    <p>{item.description}</p>
                    <button
                      type="button"
                      className="text-button"
                      onClick={() => jumpToEnquiry(`Interested in ${item.name} from ${displayName}.`)}
                    >
                      Enquire about {item.name} →
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Pricing & MOQ */}
            <section className="detail-card">
              <h2>Pricing &amp; minimum order</h2>
              <div className="detail-pricing-grid">
                <div>
                  <span className="spec-muted">Indicative starting rate</span>
                  <strong>{listing.price}</strong>
                  <p>Illustrative pricing for prototype comparison only.</p>
                </div>
                <div>
                  <span className="spec-muted">Minimum order quantity</span>
                  <strong>{listing.moq ?? "No fixed minimum"}</strong>
                  <p>Availability status: {availabilityLabels[listing.availability]}.</p>
                </div>
              </div>
            </section>

            {/* Location & Availability */}
            <section id="business-location" className="detail-card">
              <h2>Location &amp; operating hours</h2>
              <div className="detail-loc-grid">
                <div>
                  <h3>Service area</h3>
                  <p className="detail-loc-line">
                    <MapPin size={15} aria-hidden="true" />
                    <strong>{listing.locality}, {listing.city}, {listing.state}</strong>
                  </p>
                  <p>{listing.serviceArea}</p>
                  <span className="spec-muted">Approx. {listing.distanceKm} km from city centre (illustrative)</span>
                </div>
                <div>
                  <h3>Availability (IST)</h3>
                  <div className="detail-hours-row">
                    <span className={`opening-status ${openNow ? "is-open" : "is-closed"}`}>
                      <Clock size={12} aria-hidden="true" />
                      {openNow ? "Open now" : "Closed now"}
                    </span>
                    <strong>{formatBusinessHours(listing.hours)}</strong>
                  </div>
                  <p>Illustrative schedule interpreted in India Standard Time — not live business availability.</p>
                </div>
              </div>
            </section>

            {/* Reviews */}
            <section id="business-reviews" className="detail-card">
              <div className="detail-card-head">
                <h2>Sample customer feedback</h2>
                <span className="detail-review-score">
                  <Star size={14} fill="currentColor" aria-hidden="true" />
                  <strong>{listing.rating.toFixed(1)}</strong> · {listing.reviews} demo reviews
                </span>
              </div>
              <p className="detail-review-note">These feedback entries are fictional demo content generated to illustrate the review section layout.</p>
              <div className="detail-reviews-list">
                {listing.sampleReviews.map((review) => (
                  <article className="detail-review-item" key={review.id}>
                    <div className="detail-review-meta">
                      <div>
                        <strong>{review.author}</strong>
                        <span>{review.role}</span>
                      </div>
                      <div className="detail-review-right">
                        <span className="review-star-chip">
                          <Star size={11} fill="currentColor" aria-hidden="true" /> {review.rating.toFixed(1)}
                        </span>
                        <span className="spec-muted">{review.date}</span>
                      </div>
                    </div>
                    <p>{review.comment}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          {/* Sticky RFQ / Enquiry Form (Foursource-inspired) */}
          <aside className="detail-enquiry-column" id="business-enquiry" ref={enquirySectionRef}>
            <div className="detail-enquiry-card" role="region" aria-label="Demo enquiry">
              <div className="detail-enquiry-header">
                <span className="enquiry-icon-badge">
                  <MessageSquare size={17} aria-hidden="true" />
                </span>
                <div>
                  <h2>Request price / Enquiry</h2>
                  <p>For {displayName}</p>
                </div>
              </div>

              {confirmation ? (
                <div className="enquiry-success" role="status">
                  <Check size={22} />
                  <div>
                    <strong>Demo enquiry saved</strong>
                    <p>Reference {confirmation}. Stored on this device only; no message has been sent to a business.</p>
                    <button type="button" className="text-button" onClick={onHistory}>View my enquiries</button>
                  </div>
                </div>
              ) : (
                <form className="enquiry-form detail-rfq-form" onSubmit={handleSubmitEnquiry}>
                  <p className="detail-rfq-note">Try the enquiry flow. Do not enter personal details — no real supplier is contacted.</p>
                  <label>
                    <span>Requirement</span>
                    <textarea
                      ref={messageRef}
                      required
                      rows={4}
                      value={message}
                      maxLength={MAX_REQUIREMENT_LENGTH}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the product, specifications or service you need"
                    />
                    <span className="input-count">{message.length}/{MAX_REQUIREMENT_LENGTH}</span>
                  </label>
                  <label>
                    <span>Order quantity (optional)</span>
                    <input
                      value={quantity}
                      maxLength={MAX_QUANTITY_LENGTH}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder={listing.moq ? `e.g. ${listing.moq}` : "e.g. 10 units"}
                    />
                  </label>
                  <label>
                    <span>Expected date (optional)</span>
                    <input
                      type="date"
                      min={today}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                    />
                  </label>
                  {preferredDate && preferredDate < today && <p role="alert">Choose today or a future date (India time).</p>}
                  {storageError && (
                    <p role="alert">
                      {storageError === "corrupt"
                        ? "Existing demo enquiries are invalid. Your stored data was not overwritten. Clear this website’s enquiry storage before retrying."
                        : storageError === "invalid"
                          ? "Please enter a valid requirement within the character limits."
                          : "Your browser could not save this demo enquiry. Please allow local storage and try again."}
                    </p>
                  )}
                  <button
                    className="primary-button"
                    type="submit"
                    disabled={!validateEnquiry(message, quantity) || Boolean(preferredDate && preferredDate < today)}
                  >
                    Save demo enquiry
                  </button>
                </form>
              )}
            </div>
          </aside>
        </div>

        {/* Related businesses */}
        <section className="detail-related">
          <div className="section-heading">
            <div>
              <h2>Similar businesses</h2>
              <p>More demo listings in {listing.category} and {listing.city}.</p>
            </div>
          </div>
          <div className="related-grid">
            {related.map((item) => (
              <button
                key={item.id}
                type="button"
                className="related-card"
                onClick={() => onOpenRelated(item)}
              >
                <ListingThumbnail listing={item} className="related-thumb" />
                <div className="related-body">
                  <strong>{getBusinessDisplayName(item)}</strong>
                  <span>{item.locality}, {item.city}</span>
                  <div className="related-footer">
                    <span className="related-price">{item.price}</span>
                    <span className="related-arrow"><ArrowUpRight size={15} aria-hidden="true" /></span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
