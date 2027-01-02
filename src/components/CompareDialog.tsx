import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { availabilityLabels, formatBusinessHours, getBusinessDisplayName, type Listing } from "../data/marketplace";
import { VendorLogo } from "./ListingMedia";

export default function CompareDialog({ businesses, onClose }: { businesses: Listing[]; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  const rows: [string, (listing: Listing) => string][] = [
    ["Category", listing => listing.category],
    ["Business type", listing => listing.type],
    ["Location", listing => `${listing.locality}, ${listing.city}`],
    ["Sample rating", listing => `${listing.rating.toFixed(1)} / 5`],
    ["Sample reviews", listing => String(listing.reviews)],
    ["Products & services", listing => listing.products.join(", ")],
    ["Indicative price", listing => listing.price],
    ["Sample opening hours", listing => formatBusinessHours(listing.hours)],
    ["Delivery", listing => listing.deliveryAvailable ? "Available" : "Unavailable"],
    ["Availability", listing => availabilityLabels[listing.availability]],
    ["Typical response", listing => listing.response],
    ["Minimum order", listing => listing.moq ?? "Not specified"],
  ];
  return <dialog ref={ref} className="listing-dialog comparison-dialog" aria-labelledby="compare-heading" onClose={onClose}>
    <div className="dialog-top">
      <div><h2 id="compare-heading">Compare businesses</h2><p>Compare up to three fictional listings. Prices may use different units.</p></div>
      <button aria-label="Close comparison" className="save-button" onClick={()=>ref.current?.close()}><X size={20}/></button>
    </div>
    <div className="compare-scroll" tabIndex={0} role="region" aria-label="Comparison table">
      <table className="comparison-table">
        <thead><tr><th scope="col">Feature</th>{businesses.map(l=><th scope="col" key={l.id}><VendorLogo listing={l} size="sm"/><strong>{getBusinessDisplayName(l)}</strong></th>)}</tr></thead>
        <tbody>{rows.map(([label,value])=><tr key={label}><th scope="row">{label}</th>{businesses.map(l=><td key={l.id}>{value(l)}</td>)}</tr>)}</tbody>
      </table>
    </div>
  </dialog>;
}
